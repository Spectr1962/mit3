import React from "react";

export function DirectAnswerBox({
  answer,
  facts = [],
}: {
  answer: string;
  facts?: readonly {
    label: string;
    value: string;
  }[];
}) {
  return (
    <section
      id="direct-answer-box"
      aria-label="Краткая сводка решения"
      className="rounded-card border-border-hairline bg-surface-card mt-4 border p-4"
    >
      <p className="text-body text-text-secondary leading-relaxed">{answer}</p>

      {facts.length > 0 && (
        <dl className="border-border-hairline text-caption mt-3 grid gap-2 border-t pt-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={`${fact.label}-${fact.value}`}
              className="rounded-badge bg-surface-elevated px-3 py-2"
            >
              <dt className="text-text-muted">{fact.label}</dt>
              <dd className="text-text-primary mt-0.5 font-semibold tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
