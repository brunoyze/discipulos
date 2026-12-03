export function FormMessage({ state }: { state?: { error?: string; ok?: string } }) {
  if (!state) return null;
  if (state.error)
    return <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{state.error}</p>;
  if (state.ok)
    return <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">{state.ok}</p>;
  return null;
}
