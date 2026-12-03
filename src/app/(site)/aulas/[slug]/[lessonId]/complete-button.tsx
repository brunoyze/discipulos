"use client";

import { useOptimistic, useTransition } from "react";
import { toggleComplete } from "@/app/actions/student";

export function CompleteButton({ lessonId, done, path }: { lessonId: string; done: boolean; path: string }) {
  const [optimistic, setOptimistic] = useOptimistic(done);
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() =>
        start(async () => {
          setOptimistic(!optimistic);
          await toggleComplete(lessonId, !optimistic, path);
        })
      }
      className={optimistic ? "btn btn-sm border border-success/40 bg-success/10 text-success" : "btn-ghost btn-sm"}
    >
      {optimistic ? "✓ Aula concluída" : "Marcar como concluída"}
    </button>
  );
}
