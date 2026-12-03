"use client";

import { useOptimistic, useTransition } from "react";
import { toggleComplete } from "@/app/actions/student";
import { IconCheck } from "@/components/icons";

export function CompleteButton({
  lessonId,
  done,
  path,
  labels,
}: {
  lessonId: string;
  done: boolean;
  path: string;
  labels: { markDone: string; done: string };
}) {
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
      className={optimistic ? "btn bg-success/15 text-success" : "btn-ghost"}
    >
      <IconCheck className="h-4 w-4" />
      {optimistic ? labels.done : labels.markDone}
    </button>
  );
}
