import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Article } from '../types/news';
import {
  FEED_SIZE_OPTIONS,
  PENALTY_PRESETS,
  runQaoaPreview,
  type FeedSizeK,
  type PenaltyPreset,
} from '../utils/qaoa';

interface QuantumEngineViewProps {
  articles: Article[];
  onReturnToFeed: () => void;
}

export function QuantumEngineView({
  articles,
  onReturnToFeed,
}: QuantumEngineViewProps) {
  const [targetK, setTargetK] = useState<FeedSizeK>(5);
  const [penaltyPreset, setPenaltyPreset] = useState<PenaltyPreset>('balanced');

  const simulation = useMemo(
    () => runQaoaPreview(articles, targetK, penaltyPreset),
    [articles, targetK, penaltyPreset]
  );

  const activePresetMeta =
    PENALTY_PRESETS.find((p) => p.id === penaltyPreset) ?? PENALTY_PRESETS[1];

  return (
    <section
      aria-labelledby="quantum-heading"
      data-testid="quantum-engine-view"
      className="animate-settle mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      {/* Page Header */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[#DCD9D0] pb-5 md:flex-row md:items-end md:justify-between dark:border-[#232832]">
        <div>
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
            SIMULATION PREVIEW · CONNECTS TO FASTAPI + QISKIT
          </p>
          <h1
            id="quantum-heading"
            className="mt-1 font-serif text-3xl sm:text-[2.15rem] font-medium tracking-[-0.02em] text-[#111315] dark:text-[#F3F4F6]"
          >
            Quantum Engine
          </h1>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[#4B525A] dark:text-[#9CA3AF]">
            Inspect how wrddra frames global wire selection as a QUBO problem
            for a 1-layer Qiskit QAOA circuit, balancing headline relevance
            against duplicate coverage across outlets and topics.
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnToFeed}
          className="inline-flex h-9 w-fit shrink-0 items-center gap-1.5 rounded-[4px] border border-[#DCD9D0] bg-white px-3.5 text-[12.5px] font-medium text-[#111315] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2A303C] dark:bg-[#14171D] dark:text-[#F3F4F6] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Return to Global Feed
        </button>
      </div>

      <div className="space-y-6">
        {/* SECTION A — QUBO Feed Selection Explorer */}
        <section
          aria-labelledby="qubo-explorer-heading"
          className="rounded-[4px] border border-[#DCD9D0] bg-white p-5 sm:p-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <div className="flex flex-col gap-4 border-b border-[#E6E4DF] pb-4 lg:flex-row lg:items-end lg:justify-between dark:border-[#232832]">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
                Section A
              </p>
              <h2
                id="qubo-explorer-heading"
                className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-[#111315] dark:text-[#F3F4F6]"
              >
                QUBO Feed Selection Explorer
              </h2>
              <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-[#4B525A] dark:text-[#9CA3AF]">
                Each candidate article maps to 1 qubit (q0–q
                {Math.max(0, simulation.rows.length - 1)}). The optimizer
                maximizes story relevance while subtracting a pairwise penalty
                when two stories share the same topic cluster, category, or
                country.
              </p>
            </div>

            <div className="shrink-0 rounded-[3px] border border-[#DCD9D0] bg-[#FAF9F6] px-3 py-2 font-mono text-[11px] text-[#111315] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#E5E7EB]">
              max Σ rᵢxᵢ − λ Σ Sᵢⱼxᵢxⱼ
            </div>
          </div>

          {/* Interactive controls + live bitstring readout */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[auto_auto_1fr] lg:items-end">
            <div>
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                Target Feed Size (<span className="normal-case">k</span>)
              </span>
              <div
                role="group"
                aria-label="Target feed size k"
                className="inline-flex items-center rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] p-0.5 dark:border-[#2A303C] dark:bg-[#0C0E12]"
              >
                {FEED_SIZE_OPTIONS.map((kVal) => {
                  const active = kVal === targetK;
                  return (
                    <button
                      key={kVal}
                      type="button"
                      data-testid={`qubo-k-${kVal}`}
                      aria-pressed={active}
                      onClick={() => setTargetK(kVal)}
                      className={`rounded-[3px] px-3.5 py-1.5 font-mono text-[12px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        active
                          ? 'border border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border border-transparent text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                      }`}
                    >
                      k={kVal}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:text-[#9CA3AF]">
                Diversity Penalty (<span className="normal-case">λ</span> ={' '}
                {activePresetMeta.lambda.toFixed(2)})
              </span>
              <div
                role="group"
                aria-label="Diversity penalty lambda"
                className="inline-flex items-center rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] p-0.5 dark:border-[#2A303C] dark:bg-[#0C0E12]"
              >
                {PENALTY_PRESETS.map((preset) => {
                  const active = preset.id === penaltyPreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`qubo-lambda-${preset.id}`}
                      aria-pressed={active}
                      onClick={() => setPenaltyPreset(preset.id)}
                      className={`rounded-[3px] px-3 py-1.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        active
                          ? 'border border-[#DCD9D0] bg-white text-[#111315] shadow-[0_1px_2px_rgba(17,19,21,0.06)] dark:border-[#343B49] dark:bg-[#1E232D] dark:text-[#F3F4F6]'
                          : 'border border-transparent text-[#4B525A] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-[#2563EB]/30 bg-[#2563EB]/[0.04] px-4 py-2.5 dark:border-[#3B82F6]/40 dark:bg-[#2563EB]/10">
              <div>
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
                  Optimal Candidate Bitstring
                </p>
                <p
                  data-testid="qubo-bitstring"
                  className="font-mono text-xl font-semibold tracking-[0.08em] tabular-nums text-[#111315] dark:text-[#F3F4F6]"
                >
                  {simulation.bitstring}
                </p>
              </div>

              <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums text-[#4B525A] dark:text-[#CBD2DC]">
                <span>
                  <strong className="text-[#111315] dark:text-[#F3F4F6]">
                    {simulation.selectedCount}
                  </strong>
                  /{simulation.rows.length} active
                </span>
                <span>
                  E ={' '}
                  <strong className="text-[#2563EB] dark:text-[#60A5FA]">
                    {simulation.objectiveEnergy.toFixed(2)}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <p className="mt-2 text-[12px] text-[#4B525A] dark:text-[#9CA3AF]">
            {activePresetMeta.description}.
          </p>

          {/* Compact qubit table */}
          <div className="mt-4 overflow-x-auto rounded-[4px] border border-[#DCD9D0] dark:border-[#232832]">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCD9D0] bg-[#FAF9F6] font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
                  <th className="px-3.5 py-2.5">Qubit</th>
                  <th className="px-3.5 py-2.5">Outlet</th>
                  <th className="px-3.5 py-2.5">Country</th>
                  <th className="px-3.5 py-2.5">Candidate Dispatch</th>
                  <th className="px-3.5 py-2.5 text-right">Relevance</th>
                  <th className="px-3.5 py-2.5 text-right">Sim. Penalty</th>
                  <th className="px-3.5 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E4DF]/80 text-[13px] dark:divide-[#232832]">
                {simulation.rows.map((row) => (
                  <tr
                    key={row.articleId}
                    data-testid={`qubo-row-${row.qubit}`}
                    data-selected={row.selected ? 'true' : 'false'}
                    className={`transition-colors ${
                      row.selected
                        ? 'bg-[#2563EB]/[0.03] dark:bg-[#2563EB]/[0.08]'
                        : 'bg-white dark:bg-[#14171D]'
                    }`}
                  >
                    <td className="px-3.5 py-2.5 font-mono text-[11.5px] font-medium tabular-nums text-[#111315] dark:text-[#F3F4F6]">
                      {row.qubit}
                    </td>
                    <td className="px-3.5 py-2.5 font-medium whitespace-nowrap text-[#111315] dark:text-[#E5E7EB]">
                      {row.outlet}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[11px] text-[#4B525A] dark:text-[#9CA3AF]">
                      {row.countryCode}
                    </td>
                    <td className="max-w-[290px] truncate px-3.5 py-2.5 text-[#4B525A] dark:text-[#A3AAB5]">
                      {row.headline}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-[11.5px] tabular-nums text-[#111315] dark:text-[#E5E7EB]">
                      {row.relevance.toFixed(2)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-[11.5px] tabular-nums text-[#4B525A] dark:text-[#9CA3AF]">
                      {row.similarityPenalty > 0
                        ? `−${row.similarityPenalty.toFixed(2)}`
                        : '0.00'}
                    </td>
                    <td className="px-3.5 py-2.5 text-right">
                      {row.selected ? (
                        <span className="inline-flex items-center rounded-[2px] border border-[#2563EB]/40 bg-[#2563EB]/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.04em] text-[#2563EB] dark:border-[#3B82F6]/50 dark:bg-[#2563EB]/20 dark:text-[#60A5FA]">
                          1 · SELECTED
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-[2px] border border-[#DCD9D0] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.04em] text-[#4B525A] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
                          0 · SKIPPED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION B — Quantum (QAOA) vs. Classical Greedy Benchmark */}
        <section
          aria-labelledby="benchmark-heading"
          className="rounded-[4px] border border-[#DCD9D0] bg-white p-5 sm:p-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <div className="flex flex-col gap-3 border-b border-[#E6E4DF] pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-[#232832]">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
                Section B
              </p>
              <h2
                id="benchmark-heading"
                className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-[#111315] dark:text-[#F3F4F6]"
              >
                QAOA vs. Classical Greedy Benchmark
              </h2>
            </div>

            <span className="inline-flex w-fit items-center rounded-[2px] border border-[#DCD9D0] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-[#4B525A] dark:border-[#2A303C] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
              SIMULATION PREVIEW · CONNECTS TO FASTAPI + QISKIT
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
            {/* Comparison Table */}
            <div className="overflow-x-auto rounded-[4px] border border-[#DCD9D0] dark:border-[#232832]">
              <table className="w-full min-w-[420px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCD9D0] bg-[#FAF9F6] font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4B525A] dark:border-[#232832] dark:bg-[#0C0E12] dark:text-[#9CA3AF]">
                    <th className="px-4 py-2.5">Metric</th>
                    <th className="px-4 py-2.5 text-right text-[#2563EB] dark:text-[#60A5FA]">
                      Qiskit QAOA <span className="normal-case">(p=1)</span>
                    </th>
                    <th className="px-4 py-2.5 text-right">Classical Greedy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E4DF]/80 dark:divide-[#232832]">
                  {simulation.metrics.map((metric) => {
                    const formatVal = (val: number) =>
                      metric.unit === ' ms' ? `${val.toFixed(1)}${metric.unit}` : `${val}${metric.unit}`;
                    return (
                      <tr key={metric.id} className="bg-white dark:bg-[#14171D]">
                        <td className="px-4 py-3">
                          <p className="text-[13px] font-medium text-[#111315] dark:text-[#F3F4F6]">
                            {metric.label}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-[#4B525A] dark:text-[#9CA3AF]">
                            {metric.note}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[13px] font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                          {formatVal(metric.qaoaValue)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[13px] font-medium tabular-nums text-[#4B525A] dark:text-[#CBD2DC]">
                          {formatVal(metric.greedyValue)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Crisp Horizontal Hairline Comparison Bars */}
            <div className="flex flex-col rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] p-4.5 dark:border-[#232832] dark:bg-[#0C0E12]">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#E6E4DF] pb-2.5 font-mono text-[10px] uppercase tracking-[0.06em] dark:border-[#232832]">
                <span className="text-[#4B525A] dark:text-[#9CA3AF]">
                  Relative Profile
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[#111315] dark:text-[#E5E7EB]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-[1px] bg-[#2563EB]"
                    />
                    QAOA
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#4B525A] dark:text-[#9CA3AF]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-[1px] bg-[#8A929E] dark:bg-[#4B5563]"
                    />
                    Greedy
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-evenly gap-3.5 py-1">
                {simulation.metrics.map((metric) => {
                  const formatVal = (val: number) =>
                    metric.unit === ' ms' ? `${val.toFixed(1)}${metric.unit}` : `${val}${metric.unit}`;
                  const qaoaPct = Math.max(
                    4,
                    Math.min(100, (metric.qaoaValue / metric.maxScale) * 100)
                  );
                  const greedyPct = Math.max(
                    4,
                    Math.min(100, (metric.greedyValue / metric.maxScale) * 100)
                  );
                  return (
                    <div key={metric.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-[12px]">
                        <span className="font-medium text-[#111315] dark:text-[#F3F4F6]">
                          {metric.label}
                        </span>
                        <span className="font-mono text-[10.5px] tabular-nums text-[#4B525A] dark:text-[#9CA3AF]">
                          {formatVal(metric.qaoaValue)} vs {formatVal(metric.greedyValue)}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="h-[6px] w-full overflow-hidden rounded-[1px] bg-[#E6E4DF] dark:bg-[#1E232D]">
                          <div
                            className="h-full bg-[#2563EB] transition-all duration-300"
                            style={{ width: `${qaoaPct}%` }}
                          />
                        </div>
                        <div className="h-[6px] w-full overflow-hidden rounded-[1px] bg-[#E6E4DF] dark:bg-[#1E232D]">
                          <div
                            className="h-full bg-[#8A929E] transition-all duration-300 dark:bg-[#4B5563]"
                            style={{ width: `${greedyPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C — Minimalist QAOA Circuit Schematic */}
        <section
          aria-labelledby="circuit-heading"
          className="rounded-[4px] border border-[#DCD9D0] bg-white p-5 sm:p-6 dark:border-[#232832] dark:bg-[#14171D]"
        >
          <div className="flex flex-col gap-2 border-b border-[#E6E4DF] pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-[#232832]">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-[#2563EB] dark:text-[#60A5FA]">
                Section C
              </p>
              <h2
                id="circuit-heading"
                className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-[#111315] dark:text-[#F3F4F6]"
              >
                QAOA Circuit Schematic (p = 1)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums text-[#4B525A] dark:text-[#9CA3AF]">
              <span>
                γ ={' '}
                <strong className="text-[#111315] dark:text-[#F3F4F6]">
                  {simulation.gamma.toFixed(2)} rad
                </strong>
              </span>
              <span>
                β ={' '}
                <strong className="text-[#111315] dark:text-[#F3F4F6]">
                  {simulation.beta.toFixed(2)} rad
                </strong>
              </span>
              <span>Qubits: {simulation.rows.length}</span>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-[4px] border border-[#DCD9D0] bg-[#FAF9F6] px-4 py-6 dark:border-[#232832] dark:bg-[#0C0E12]">
            <svg
              viewBox="0 0 880 238"
              role="img"
              aria-label="1-layer QAOA circuit diagram from |0> through Hadamard superposition, Cost Layer U(C, gamma), Mixer Layer U(B, beta), and Measurement"
              className="mx-auto block w-full min-w-[680px] max-w-[920px] text-[#111315] dark:text-[#E5E7EB]"
            >
              {/* Stage labels along top */}
              <g className="font-mono text-[10px]" fill="currentColor" opacity="0.72">
                <text x="66" y="22" textAnchor="middle">
                  INIT
                </text>
                <text x="190" y="22" textAnchor="middle">
                  SUPERPOSITION
                </text>
                <text
                  x="380"
                  y="22"
                  textAnchor="middle"
                  className="fill-[#2563EB] dark:fill-[#60A5FA]"
                  opacity="1"
                >
                  COST LAYER · U(C, γ)
                </text>
                <text x="580" y="22" textAnchor="middle">
                  MIXER LAYER · U(B, β)
                </text>
                <text x="770" y="22" textAnchor="middle">
                  MEASURE
                </text>
              </g>

              {/* Dashed separator between stage header and circuit wires */}
              <line
                x1="36"
                y1="34"
                x2="844"
                y2="34"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="1"
              />

              {/* Horizontal qubit wires (q0, q1, q2, q7 representative) */}
              {[68, 108, 148, 198].map((y, idx) => {
                const label = idx === 3 ? 'q7 |0⟩' : `q${idx} |0⟩`;
                return (
                  <g key={y}>
                    <text
                      x="64"
                      y={y + 4}
                      textAnchor="end"
                      className="font-mono text-[12px]"
                      fill="currentColor"
                    >
                      {label}
                    </text>
                    <line
                      x1="82"
                      y1={y}
                      x2="824"
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.35"
                      strokeWidth="1.25"
                    />
                  </g>
                );
              })}

              {/* Ellipsis indicator for q3..q6 */}
              <text
                x="48"
                y="177"
                textAnchor="middle"
                className="font-mono text-[12px]"
                fill="currentColor"
                opacity="0.55"
              >
                ⋮
              </text>

              {/* Hadamard gates (H) */}
              {[68, 108, 148, 198].map((y) => (
                <g key={`h-${y}`}>
                  <rect
                    x="170"
                    y={y - 16}
                    width="40"
                    height="32"
                    rx="3"
                    className="fill-white stroke-[#111315] dark:fill-[#14171D] dark:stroke-[#E5E7EB]"
                    strokeWidth="1.25"
                  />
                  <text
                    x="190"
                    y={y + 4}
                    textAnchor="middle"
                    className="font-mono text-[13px] font-semibold"
                    fill="currentColor"
                  >
                    H
                  </text>
                </g>
              ))}

              {/* Cost Layer U(C, gamma) — single spanning editorial block in cobalt hairline */}
              <rect
                x="306"
                y="48"
                width="148"
                height="170"
                rx="4"
                className="fill-[#2563EB]/[0.08] stroke-[#2563EB] dark:fill-[#3B82F6]/[0.14] dark:stroke-[#60A5FA]"
                strokeWidth="1.5"
              />
              <text
                x="380"
                y="122"
                textAnchor="middle"
                className="fill-[#2563EB] font-serif text-[20px] font-medium dark:fill-[#60A5FA]"
              >
                U(C, γ)
              </text>
              <text
                x="380"
                y="142"
                textAnchor="middle"
                className="fill-[#2563EB] font-mono text-[10px] dark:fill-[#60A5FA]"
              >
                e⁻ⁱᵞᴴᶜ · γ={simulation.gamma.toFixed(2)}
              </text>
              <text
                x="380"
                y="162"
                textAnchor="middle"
                className="font-mono text-[9.5px]"
                fill="currentColor"
                opacity="0.7"
              >
                Pairwise Sᵢⱼ ZZ Gates
              </text>

              {/* Mixer Layer U(B, beta) — single spanning hairline block */}
              <rect
                x="512"
                y="48"
                width="136"
                height="170"
                rx="4"
                className="fill-white stroke-[#111315] dark:fill-[#14171D] dark:stroke-[#E5E7EB]"
                strokeWidth="1.25"
              />
              <text
                x="580"
                y="122"
                textAnchor="middle"
                className="font-serif text-[20px] font-medium"
                fill="currentColor"
              >
                U(B, β)
              </text>
              <text
                x="580"
                y="142"
                textAnchor="middle"
                className="font-mono text-[10px]"
                fill="currentColor"
                opacity="0.78"
              >
                e⁻ⁱᵝᴴᴮ · β={simulation.beta.toFixed(2)}
              </text>
              <text
                x="580"
                y="162"
                textAnchor="middle"
                className="font-mono text-[9.5px]"
                fill="currentColor"
                opacity="0.65"
              >
                RX(2β) Mixing Rotations
              </text>

              {/* Measurement boxes */}
              {[68, 108, 148, 198].map((y) => (
                <g key={`m-${y}`}>
                  <rect
                    x="748"
                    y={y - 16}
                    width="44"
                    height="32"
                    rx="3"
                    className="fill-white stroke-[#111315] dark:fill-[#14171D] dark:stroke-[#E5E7EB]"
                    strokeWidth="1.25"
                  />
                  {/* Minimalist meter arc + needle */}
                  <path
                    d={`M ${759} ${y + 7} A 11 11 0 0 1 ${781} ${y + 7}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="770"
                    y1={y + 7}
                    x2="778"
                    y2={y - 6}
                    stroke="#2563EB"
                    strokeWidth="1.5"
                  />
                </g>
              ))}

              {/* Bitstring output arrow */}
              <text
                x="836"
                y="134"
                textAnchor="start"
                className="font-mono text-[10px]"
                fill="#2563EB"
              >
                z ∈
              </text>
              <text
                x="836"
                y="148"
                textAnchor="start"
                className="font-mono text-[10px]"
                fill="currentColor"
                opacity="0.72"
              >
                {'{0,1}ⁿ'}
              </text>

              {/* Pipeline flow chevrons along top stage rail */}
              {[124, 266, 484, 678].map((cx) => (
                <path
                  key={`arr-${cx}`}
                  d={`M ${cx - 3} 15.5 L ${cx + 1} 18.5 L ${cx - 3} 21.5`}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[#4B525A] dark:text-[#9CA3AF]">
            <span>
              Pipeline: |0⟩ → H (Superposition) → U(C, γ) Cost Layer → U(B, β)
              Mixer Layer → Measure
            </span>
            <span>Endpoint: POST /api/qaoa/diversify · FastAPI + Qiskit</span>
          </div>
        </section>
      </div>
    </section>
  );
}
