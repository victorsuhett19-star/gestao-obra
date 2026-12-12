export const STATUS_OBRA_LABEL: Record<string, string> = {
  PLANEJAMENTO: "Planejamento",
  EM_ANDAMENTO: "Em andamento",
  PAUSADA: "Pausada",
  CONCLUIDA: "Concluída",
  CANCELADA: "Cancelada",
};

export const STATUS_OBRA_COLOR: Record<string, string> = {
  PLANEJAMENTO: "bg-slate-100 text-slate-700",
  EM_ANDAMENTO: "bg-blue-500/15 text-blue-600",
  PAUSADA: "bg-amber-500/15 text-amber-600",
  CONCLUIDA: "bg-emerald-500/15 text-emerald-600",
  CANCELADA: "bg-red-500/15 text-red-600",
};

export const TRADE_LABEL: Record<string, string> = {
  MARCENARIA: "Marcenaria",
  OBRA: "Obra",
  PROJETO: "Projeto",
  MARMORARIA: "Marmoraria",
  VIDRACARIA: "Vidraçaria",
  SERRALHERIA: "Serralheria",
};

export const TIPO_CLIENTE_ORCAMENTO_LABEL: Record<string, string> = {
  METRAGEM_COMUM: "Metragem comum",
  CLIENTE_RECORRENTE: "Cliente recorrente",
  CLIENTE_RESIDENCIAL: "Cliente residencial",
  CLIENTE_COMERCIAL: "Cliente comercial",
};

// Cores usadas nos gráficos do dashboard financeiro — uma cor fixa por
// especialidade, mais duas categorias "guarda-chuva" para obras turn-key
// (mais de uma especialidade marcada) e despesas gerais da empresa (não
// ligadas a nenhuma obra específica).
export const TRADE_CHART_COLOR: Record<string, string> = {
  MARCENARIA: "#b45309",
  OBRA: "#2563eb",
  PROJETO: "#7c3aed",
  MARMORARIA: "#64748b",
  VIDRACARIA: "#06b6d4",
  SERRALHERIA: "#dc2626",
  MULTIPLAS: "#16a34a",
  GERAL: "#94a3b8",
};

export const TRADE_CHART_LABEL: Record<string, string> = {
  ...TRADE_LABEL,
  MULTIPLAS: "Turn-key (várias especialidades)",
  GERAL: "Despesas gerais da empresa",
};

export const STATUS_TAREFA_LABEL: Record<string, string> = {
  A_FAZER: "A Fazer",
  EM_ANDAMENTO: "Em Andamento",
  EM_REVISAO: "Em Revisão",
  CONCLUIDA: "Concluída",
};

export const STATUS_TAREFA_COLOR: Record<string, string> = {
  A_FAZER: "bg-slate-100 text-slate-600",
  EM_ANDAMENTO: "bg-blue-500/15 text-blue-600",
  EM_REVISAO: "bg-amber-500/15 text-amber-600",
  CONCLUIDA: "bg-emerald-500/15 text-emerald-600",
};

export const PRIORIDADE_TAREFA_LABEL: Record<string, string> = {
  BAIXA: "Baixa",
  NORMAL: "Normal",
  ALTA: "Alta",
  URGENTE: "Urgente",
};

export const PRIORIDADE_TAREFA_COLOR: Record<string, string> = {
  BAIXA: "bg-slate-100 text-slate-500",
  NORMAL: "bg-blue-50 text-blue-600",
  ALTA: "bg-amber-50 text-amber-700",
  URGENTE: "bg-red-50 text-red-700",
};

export const STATUS_ETAPA_PROJETO_LABEL: Record<string, string> = {
  AGUARDANDO: "Aguardando",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDA: "Concluída",
};

export const PAPEL_LABEL: Record<string, string> = {
  ADMIN: "Admin",
  GESTOR: "Gestor",
  ENGENHEIRO: "Engenheiro",
  MESTRE_OBRA: "Mestre de obra",
};

export const STATUS_ETAPA_LABEL: Record<string, string> = {
  NAO_INICIADA: "Não iniciada",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDA: "Concluída",
  ATRASADA: "Atrasada",
};

export const STATUS_ETAPA_COLOR: Record<string, string> = {
  NAO_INICIADA: "bg-slate-100 text-slate-700",
  EM_ANDAMENTO: "bg-blue-500/15 text-blue-600",
  CONCLUIDA: "bg-emerald-500/15 text-emerald-600",
  ATRASADA: "bg-red-500/15 text-red-600",
};

export const CATEGORIA_ORCAMENTO_LABEL: Record<string, string> = {
  MATERIAL: "Material",
  MAO_DE_OBRA: "Mão de obra",
  SERVICO: "Serviço",
  EQUIPAMENTO: "Equipamento",
  OUTROS: "Outros",
};

export const TIPO_LANCAMENTO_LABEL: Record<string, string> = {
  CUSTO: "Custo",
  RECEITA: "Receita",
  PAGAMENTO: "Pagamento",
};

export const TIPO_LANCAMENTO_COLOR: Record<string, string> = {
  CUSTO: "bg-red-500/15 text-red-600",
  RECEITA: "bg-emerald-500/15 text-emerald-600",
  PAGAMENTO: "bg-blue-500/15 text-blue-600",
};

export const STATUS_PEDIDO_LABEL: Record<string, string> = {
  RASCUNHO: "Rascunho",
  ENVIADO: "Enviado",
  CONFIRMADO: "Confirmado",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
};

export const STATUS_PEDIDO_COLOR: Record<string, string> = {
  RASCUNHO: "bg-slate-100 text-slate-700",
  ENVIADO: "bg-blue-500/15 text-blue-600",
  CONFIRMADO: "bg-amber-500/15 text-amber-600",
  ENTREGUE: "bg-emerald-500/15 text-emerald-600",
  CANCELADO: "bg-red-500/15 text-red-600",
};

export const CLIMA_LABEL: Record<string, string> = {
  ENSOLARADO: "☀️ Ensolarado",
  NUBLADO: "☁️ Nublado",
  CHUVOSO: "🌧️ Chuvoso",
  IMPRATICAVEL: "⛔ Imprático",
};

export const STATUS_CONFERENCIA_LABEL: Record<string, string> = {
  VENDA_FUTURA: "Venda futura",
  CONFERENCIA_MEDIDAS: "Conferência de medidas",
  AJUSTE_PROJETO: "Ajuste de projeto",
  CONFERENCIA_PROJETOS: "Conferência de projetos",
  DESENHO_PROJETOS: "Desenho de projetos",
  CONCLUIDO: "Concluído",
};

export const STATUS_MONTAGEM_LABEL: Record<string, string> = {
  FILA: "Fila",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDA: "Concluída",
};

export const STATUS_MONTAGEM_COLOR: Record<string, string> = {
  FILA: "bg-slate-100 text-slate-700",
  EM_ANDAMENTO: "bg-blue-500/15 text-blue-600",
  CONCLUIDA: "bg-emerald-500/15 text-emerald-600",
};

export const STATUS_ITEM_VISTORIA_LABEL: Record<string, string> = {
  PENDENTE: "Pendente",
  CONCLUIDO_SEM_OCORRENCIA: "Concluído sem ocorrência",
  CONCLUIDO_COM_OCORRENCIA: "Concluído com ocorrência",
};

export const STATUS_ITEM_VISTORIA_COLOR: Record<string, string> = {
  PENDENTE: "bg-slate-100 text-slate-700",
  CONCLUIDO_SEM_OCORRENCIA: "bg-emerald-500/15 text-emerald-600",
  CONCLUIDO_COM_OCORRENCIA: "bg-amber-500/15 text-amber-600",
};

export const STATUS_ATENDIMENTO_LABEL: Record<string, string> = {
  ENTRADA_LEADS: "Entrada de leads",
  CONTATO_REALIZADO: "Contato realizado",
  PROPOSTA_ENVIADA: "Proposta enviada",
  NEGOCIACAO: "Negociação",
  GANHO: "Ganho",
  PERDIDO: "Perdido",
};

export const ORIGEM_ATENDIMENTO_LABEL: Record<string, string> = {
  LEAD: "🎯 Lead",
  CLIENTE_DE_PORTA: "🚶 Cliente de porta",
  JA_CLIENTE: "🔄 Já é cliente",
  INDICACAO: "👥 Indicação",
};

export const FAIXA_INVESTIMENTO_LABEL: Record<string, string> = {
  ATE_10K: "Até R$ 10.000",
  DE_10K_A_30K: "R$ 10.000 – R$ 30.000",
  DE_30K_A_60K: "R$ 30.000 – R$ 60.000",
  DE_60K_A_100K: "R$ 60.000 – R$ 100.000",
  ACIMA_100K: "Acima de R$ 100.000",
};

export const TIPO_EVENTO_LABEL: Record<string, string> = {
  REUNIAO: "Reunião",
  VISITA: "Visita",
  ENTREGA: "Entrega",
  OUTRO: "Outro",
};

export const TIPO_REGISTRO_PONTO_LABEL: Record<string, string> = {
  TRABALHO: "Trabalho",
  FALTA: "Falta",
  ATESTADO: "Atestado",
  FERIADO: "Feriado",
  FOLGA: "Folga",
};

export const TIPO_REGISTRO_PONTO_COLOR: Record<string, string> = {
  TRABALHO: "bg-emerald-500/15 text-emerald-600",
  FALTA: "bg-red-500/15 text-red-600",
  ATESTADO: "bg-amber-500/15 text-amber-600",
  FERIADO: "bg-blue-500/15 text-blue-600",
  FOLGA: "bg-slate-100 text-slate-700",
};

export const TIPO_FOLGA_LABEL: Record<string, string> = {
  FERIAS: "Férias",
  FOLGA: "Folga",
};

export const STATUS_FOLGA_LABEL: Record<string, string> = {
  SOLICITADA: "Solicitada",
  APROVADA: "Aprovada",
  RECUSADA: "Recusada",
};

export const STATUS_FOLGA_COLOR: Record<string, string> = {
  SOLICITADA: "bg-amber-500/15 text-amber-600",
  APROVADA: "bg-emerald-500/15 text-emerald-600",
  RECUSADA: "bg-red-500/15 text-red-600",
};

export const STATUS_FOLHA_LABEL: Record<string, string> = {
  PENDENTE: "Pendente",
  PAGA: "Paga",
};

export const STATUS_FOLHA_COLOR: Record<string, string> = {
  PENDENTE: "bg-amber-500/15 text-amber-600",
  PAGA: "bg-emerald-500/15 text-emerald-600",
};

// Formata um timestamp real (ex: criadoEm, horário de assinatura) no fuso do
// servidor. Não use para campos que vieram de um <input type="date"> puro —
// use formatDateOnly para esses (veja o comentário lá).
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR").format(date);
}

// `new Date("2026-09-01")` (o formato de um <input type="date">) é
// interpretado como meia-noite em UTC. Formatar isso no fuso local do
// servidor (ex: Brasília, UTC-3) exibe o dia ANTERIOR errado. Como a
// intenção desses campos é representar um dia de calendário sem hora, a
// leitura de volta também precisa ser em UTC — não no fuso local.
export function formatDateOnly(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(date);
}

export const TIPO_CONTA_FINANCEIRA_LABEL: Record<string, string> = {
  PAGAR: "A pagar",
  RECEBER: "A receber",
};

export function formatHora(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatBRL(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

/** Converte um número digitado no formato brasileiro ("5.430,00" ou "5430,00"
 * ou "5430.00") pro valor numérico correspondente. Usado em todos os campos
 * de valor (R$) do sistema, que aceitam texto livre em vez de <input
 * type="number"> — esse último rejeita o ponto como separador de milhar. */
export function parseValorBR(valor: string): number {
  const limpo = valor.trim();
  // Se tem vírgula, ela é o separador decimal — remove os pontos de milhar
  // antes dela e troca a vírgula por ponto.
  if (limpo.includes(",")) {
    return Number(limpo.replace(/\./g, "").replace(",", "."));
  }
  // Sem vírgula: um único ponto é tratado como decimal (ex: "5430.00"),
  // mais de um ponto é tratado como milhar (ex: "5.430" vira 5430).
  const pontos = (limpo.match(/\./g) ?? []).length;
  if (pontos > 1) return Number(limpo.replace(/\./g, ""));
  return Number(limpo);
}

/** Soma valores por categoria ignorando diferença de maiúsculas, acentos e
 * espaços ("Comida", "comida " e "COMIDA" viram uma categoria só). O nome
 * exibido é o da primeira ocorrência, com a primeira letra maiúscula. */
export function somarPorCategoria(
  grupos: Map<string, GrupoCategoria>,
  categoria: string | null | undefined,
  valor: number,
  item?: ItemDetalhe
) {
  const limpa = (categoria ?? "").trim().replace(/\s+/g, " ");
  const label = limpa
    ? limpa.charAt(0).toUpperCase() + limpa.slice(1)
    : "Sem categoria";
  const chave = label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const atual = grupos.get(chave);
  if (atual) {
    atual.valor += valor;
    if (item) atual.itens.push(item);
  } else {
    grupos.set(chave, { label, valor, itens: item ? [item] : [] });
  }
}

/** Um lançamento dentro de uma categoria (usado pra listar ao clicar no gráfico). */
export type ItemDetalhe = { id: string; descricao: string; data: Date; valor: number };
export type GrupoCategoria = { label: string; valor: number; itens: ItemDetalhe[] };

export function categoriasOrdenadas(
  grupos: Map<string, GrupoCategoria>
): [string, number, ItemDetalhe[]][] {
  return Array.from(grupos.values())
    .map((g): [string, number, ItemDetalhe[]] => [g.label, g.valor, g.itens])
    .sort((a, b) => b[1] - a[1]);
}
