export function FormMessage({ state }: { state?: { error?: string; ok?: string } }) {
  if (!state) return null;
  if (state.error)
    return <p className="rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger">{state.error}</p>;
  if (state.ok)
    return <p className="rounded-2xl bg-success/10 px-4 py-3 text-sm text-success">{state.ok}</p>;
  return null;
}
