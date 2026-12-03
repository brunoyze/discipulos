import "server-only";
import { extractYoutubeId } from "./youtube";

export type ImportedVideo = { id: string; title: string; description: string; duration: string | null };
export type ImportedPlaylist = { title: string; videos: ImportedVideo[]; source: "api" | "rss"; truncated: boolean };

/** Aceita link de playlist (…?list=PL…) ou o próprio ID. */
export function extractPlaylistId(input: string): string | null {
  const s = input.trim();
  if (/^(PL|UU|OL|FL|LL)[\w-]{10,}$/.test(s)) return s;
  try {
    return new URL(s).searchParams.get("list");
  } catch {
    return null;
  }
}

const unescape = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

/** "PT1H2M3S" → "1:02:03" */
function isoDuration(iso: string | undefined): string | null {
  const m = iso?.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return null;
  const [h, min, s] = [Number(m[1] ?? 0), Number(m[2] ?? 0), Number(m[3] ?? 0)];
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(min)}:${pad(s)}` : `${min}:${pad(s)}`;
}

async function viaApi(playlistId: string, key: string): Promise<ImportedPlaylist> {
  const base = "https://www.googleapis.com/youtube/v3";
  const meta = await fetch(`${base}/playlists?part=snippet&id=${playlistId}&key=${key}`).then((r) => r.json());
  const title: string = meta.items?.[0]?.snippet?.title ?? "Playlist";
  const items: { id: string; title: string; description: string }[] = [];
  let page = "";
  do {
    const r = await fetch(
      `${base}/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${key}${page ? `&pageToken=${page}` : ""}`,
    ).then((x) => x.json());
    if (r.error) throw new Error(r.error.message);
    for (const it of r.items ?? []) {
      const sn = it.snippet;
      if (!sn?.resourceId?.videoId || sn.title === "Private video" || sn.title === "Deleted video") continue;
      items.push({ id: sn.resourceId.videoId, title: sn.title, description: sn.description ?? "" });
    }
    page = r.nextPageToken ?? "";
  } while (page && items.length < 500);

  const durations = new Map<string, string | null>();
  for (let i = 0; i < items.length; i += 50) {
    const ids = items.slice(i, i + 50).map((v) => v.id).join(",");
    const r = await fetch(`${base}/videos?part=contentDetails&id=${ids}&key=${key}`).then((x) => x.json());
    for (const v of r.items ?? []) durations.set(v.id, isoDuration(v.contentDetails?.duration));
  }
  return { title, videos: items.map((v) => ({ ...v, duration: durations.get(v.id) ?? null })), source: "api", truncated: false };
}

async function viaRss(playlistId: string): Promise<ImportedPlaylist> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistId}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Playlist não encontrada. Ela precisa ser Pública ou Não listada.");
  const xml = await res.text();
  const title = unescape(xml.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "Playlist");
  const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? "",
    title: unescape(e.match(/<media:title>([\s\S]*?)<\/media:title>/)?.[1] ?? ""),
    description: unescape(e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? ""),
    duration: null,
  }));
  // o feed traz os mais recentes primeiro; a playlist costuma estar em ordem de aula
  return { title, videos: videos.filter((v) => v.id), source: "rss", truncated: videos.length >= 15 };
}

export async function fetchPlaylist(playlistId: string): Promise<ImportedPlaylist> {
  const key = process.env.YOUTUBE_API_KEY;
  return key ? viaApi(playlistId, key) : viaRss(playlistId);
}

/** Título de um vídeo (funciona com vídeos Não listados). */
export async function fetchVideoTitle(videoId: string): Promise<string | null> {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
    if (!r.ok) return null;
    return ((await r.json()) as { title?: string }).title ?? null;
  } catch {
    return null;
  }
}

/** Vários links (um por linha) → vídeos com título. */
export async function fetchVideosFromLinks(text: string): Promise<ImportedVideo[]> {
  const ids = [...new Set(text.split(/\s+/).map((l) => extractYoutubeId(l)).filter(Boolean) as string[])];
  const titles = await Promise.all(ids.map(fetchVideoTitle));
  return ids.map((id, i) => ({ id, title: titles[i] ?? `Aula ${i + 1}`, description: "", duration: null }));
}
