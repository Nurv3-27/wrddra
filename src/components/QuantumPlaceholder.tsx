import { ArrowLeft } from 'lucide-react';

interface QuantumPlaceholderProps {
  onReturnToFeed: () => void;
}

const ARCHITECTURE_ROWS = [
  {
    index: '01',
    title: 'QUBO Diversity Matrix',
    detail:
      'Encodes article relevance weights on the diagonal and pairwise semantic similarity penalties off-diagonal across global outlets.',
  },
  {
    index: '02',
    title: 'QAOA Circuit Diagram',
    detail:
      'Displays parameterized cost/mixer layers, circuit depth, and sampled bitstring probabilities returned from Qiskit.',
  },
  {
    index: '03',
    title: 'Quantum vs. Classical Benchmarks',
    detail:
      'Tracks duplicate suppression rate, cross-country entropy, and runtime against greedy and MMR classical baselines.',
  },
];

export function QuantumPlaceholder({ onReturnToFeed }: QuantumPlaceholderProps) {
  return (
    <section
      aria-labelledby="quantum-heading"
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="rounded-[4px] border border-[#E6E4DF] bg-white p-7 sm:p-10 dark:border-[#232832] dark:bg-[#14171D]">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#2563EB] dark:text-[#60A5FA]">
          Backend Integration Pending
        </p>

        <h1
          id="quantum-heading"
          className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
        >
          Quantum Engine
        </h1>

        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5B6168] dark:text-[#A3AAB5]">
          This architectural view will connect wrddra to the Python FastAPI and
          Qiskit QAOA backend service to run real-time feed diversification,
          rendering the QUBO diversity matrix, circuit diagram, and Quantum vs.
          Classical benchmarks on live wire batches.
        </p>

        <div className="mt-8 divide-y divide-[#E6E4DF] border-y border-[#E6E4DF] dark:divide-[#232832] dark:border-[#232832]">
          {ARCHITECTURE_ROWS.map((row) => (
            <div
              key={row.index}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[44px_1fr] sm:gap-4 sm:py-5"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                {row.index}
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#111315] dark:text-[#F3F4F6]">
                  {row.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#5B6168] dark:text-[#9CA3AF]">
                  {row.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-[#5B6168] dark:text-[#9CA3AF]">
            POST /api/qaoa/diversify · FastAPI + Qiskit
          </span>

          <button
            type="button"
            onClick={onReturnToFeed}
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#E6E4DF] bg-[#FAF9F6] px-3.5 py-2 text-[13px] font-medium text-[#111315] transition-colors hover:border-[#CFCBC2] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#F3F4F6] dark:hover:border-[#343B49] dark:hover:bg-[#1E232D]"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Return to Global Feed
          </button>
        </div>
      </div>
    </section>
  );
}
