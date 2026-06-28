"use client";

import { useEffect, useState } from "react";
import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";

export function OrderingQuestion({
  question,
  value,
  onChange,
}: {
  question: ClientQuestion;
  value?: Response;
  onChange: (r: Response) => void;
}) {
  const items = (question.options as { items: string[] }).items;
  const init =
    value?.type === "ordering" ? value.order : items.map((_, i) => i);
  const [order, setOrder] = useState<number[]>(init);
  const [dragFrom, setDragFrom] = useState<number | null>(null);

  useEffect(() => {
    if (value?.type === "ordering") setOrder(value.order);
  }, [value]);

  const setNext = (next: number[]) => {
    setOrder(next);
    onChange({ type: "ordering", order: next });
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    const next = [...order];
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    setNext(next);
  };

  return (
    <div>
      <p className="mb-4 text-lg font-semibold text-slate-950">
        {question.prompt}
      </p>
      <ol className="space-y-3">
        {order.map((itemIdx, pos) => (
          <li
            key={itemIdx}
            draggable
            onDragStart={() => setDragFrom(pos)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragFrom !== null) move(dragFrom, pos);
              setDragFrom(null);
            }}
            className="flex items-center gap-2 border border-slate-300 bg-white p-3"
          >
            <span className="flex h-7 w-7 items-center justify-center bg-slate-900 text-sm text-white">
              {pos + 1}
            </span>
            <span className="flex-1">{items[itemIdx]}</span>
            <button
              type="button"
              aria-label="Move up"
              className="border border-slate-300 px-2 py-1"
              onClick={() => move(pos, pos - 1)}
            >
              Up
            </button>
            <button
              type="button"
              aria-label="Move down"
              className="border border-slate-300 px-2 py-1"
              onClick={() => move(pos, pos + 1)}
            >
              Down
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
