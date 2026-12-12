"use client";

import { useState } from "react";
import { formatBRL, formatDateOnly, type ItemDetalhe } from "@/lib/labels";

export type DonutSegment = {
  key: string;
  label: string;
  valor: number;
  cor: string;
  // Lançamentos que compõem a fatia — quando presentes, o nome na legenda
  // vira um botão que lista só eles.
  itens?: ItemDetalhe[];
};

// Gráfico de pizza (donut) em CSS puro via conic-gradient — sem dependências
// externas. `segments` já vem ordenado como deve aparecer na legenda; só
// entram no desenho os valores > 0.
export function DonutChart({
  titulo,
  segments,
}: {
  titulo: string;
  segments: DonutSegment[];
}) {
  const [aberta, setAberta] = useState<string | null>(null);
  const total = segments.reduce((acc, s) => acc + Math.max(s.valor, 0), 0);
  const comValor = segments.filter((s) => s.valor > 0);
  const selecionada = segments.find((s) => s.key === aberta && s.itens?.length);
  const itensSelecionados = [...(selecionada?.itens ?? [])].sort(
    (a, b) => b.data.getTime() - a.data.getTime()
  );

  let gradient = "#e2e8f0, #e2e8f0";
  if (total > 0 && comValor.length > 0) {
    let acumulado = 0;
    const partes: string[] = [];
    for (const s of comValor) {
      const inicio = (acumulado / total) * 100;
      acumulado += s.valor;
      const fim = (acumulado / total) * 100;
      partes.push(`${s.cor} ${inicio}% ${fim}%`);
    }
    gradient = partes.join(", ");
  }

  return (
    <div className="card p-5">
      <p className="text-sm font-semibold text-slate-800">{titulo}</p>
      {segments.some((s) => s.itens?.length) && (
        <p className="mt-0.5 text-xs text-slate-500">
          Clique em um nome para ver só os lançamentos dele.
        </p>
      )}
      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
        <div
          className="relative h-40 w-40 shrink-0 rounded-full"
          style={{ background: `conic-gradient(${gradient})` }}
        >
          <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-surface text-center">
            <span className="text-xs text-slate-500">Total</span>
            <span className="text-sm font-semibold text-slate-900">
              {formatBRL(total)}
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-0.5">
          {segments.map((s) => {
            const pct = total > 0 ? (s.valor / total) * 100 : 0;
            const clicavel = !!s.itens?.length;
            const ativa = selecionada?.key === s.key;
            return (
              <button
                key={s.key}
                type="button"
                disabled={!clicavel}
                aria-expanded={clicavel ? ativa : undefined}
                onClick={() => setAberta(ativa ? null : s.key)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-sm ${
                  ativa ? "bg-slate-100" : ""
                } ${clicavel ? "cursor-pointer hover:bg-slate-100" : "cursor-default"}`}
              >
                <span className="flex items-center gap-2 text-slate-700">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: s.cor }}
                  />
                  <span className={clicavel ? "underline-offset-2 hover:underline" : ""}>
                    {s.label}
                  </span>
                </span>
                <span className="whitespace-nowrap text-slate-500">
                  {formatBRL(s.valor)}
                  <span className="ml-1 text-xs text-slate-500">
                    ({pct.toFixed(0)}%)
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selecionada && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-800">
              {selecionada.label} — {itensSelecionados.length}{" "}
              {itensSelecionados.length === 1 ? "lançamento" : "lançamentos"}
            </p>
            <button
              type="button"
              onClick={() => setAberta(null)}
              className="text-xs font-medium text-slate-500 hover:underline"
            >
              Fechar
            </button>
          </div>
          <div className="mt-2 max-h-96 overflow-auto">
            <table className="w-full text-sm">
              <tbody>
                {itensSelecionados.map((i) => (
                  <tr key={i.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 pr-3 text-slate-500">{formatDateOnly(i.data)}</td>
                    <td className="py-2 pr-3 font-medium text-slate-900">{i.descricao}</td>
                    <td className="whitespace-nowrap py-2 text-right font-medium text-slate-900">
                      {formatBRL(i.valor)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
