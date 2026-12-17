"use client";

import { useEffect, useState } from "react";
import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { Button } from "@/ui/Button";

export function OrderingQuestion({
  question,
  order: startOrder,
  value,
  onChange,
}: {
  question: ClientQuestion;
  order: number[];
  value?: Response;
  onChange: (r: Response) => void;
}) {
  const items = (question.options as { items: string[] }).items;
  const init = value?.type === "ordering" ? value.order : startOrder;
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
      <p className="mb-5 font-display text-2xl font-semibold leading-tight text-ink">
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
            className="grid gap-3 rounded-md border border-brand-100 bg-surface-raised p-4 shadow-low sm:grid-cols-[auto_1fr_auto]"
          >
            <span className="flex size-9 items-center justify-center rounded-md bg-brand-900 font-mono text-sm font-semibold text-ink-inverse">
              {pos + 1}
            </span>
            <span className="leading-6 text-ink">{items[itemIdx]}</span>
            <span className="flex gap-2">
              <Button type="button" variant="secondary" size="sm" aria-label="Move up" title={`Move ${items[itemIdx]} up`} onClick={() => move(pos, pos - 1)}>
                Up
              </Button>
              <Button type="button" variant="secondary" size="sm" aria-label="Move down" title={`Move ${items[itemIdx]} down`} onClick={() => move(pos, pos + 1)}>
                Down
              </Button>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
