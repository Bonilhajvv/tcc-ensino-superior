// Cada item aponta para public/viz/<tipo>/<id>.html (copiado por scripts/copiar-visualizacoes.mjs).
// O menu agrupa pelo tipo, na ordem em que os tipos aparecem aqui.
// `grupo` (opcional) cria uma sanfona dentro do tipo; em um tipo com grupos, todo item precisa de um.
export const visualizacoes = [
  { tipo: 'geospatial', id: 'geospatial_raca_ies', titulo: 'Raça/cor nas IES por estado' },
  { tipo: 'geospatial', id: 'geospatial_bubble_ies', titulo: 'IES no mapa (bolhas)', pesado: true },

  { tipo: 'streamgraph', id: 'streamgraph_sexo', titulo: 'Docentes por sexo' },
  { tipo: 'streamgraph', id: 'streamgraph_sexo_homens', titulo: 'Docentes homens' },
  { tipo: 'streamgraph', id: 'streamgraph_sexo_mulheres', titulo: 'Docentes mulheres' },
  { tipo: 'streamgraph', id: 'streamgraph_raca_docentes', titulo: 'Docentes por raça/cor' },
  {
    tipo: 'streamgraph',
    id: 'streamgraph_raca_docentes_preta_amarela_indigena',
    titulo: 'Docentes pretos, amarelos e indígenas',
  },
  { tipo: 'streamgraph', id: 'streamgraph_raca_alunos_brasil', titulo: 'Nacional - Alunos por raça/cor' },

  { tipo: 'sankey', id: 'sankey_situacao_alunos', titulo: 'Situação dos alunos por perfil' },
  { tipo: 'sankey', id: 'sankey_situacao_alunos_cores', titulo: 'Situação dos alunos por perfil (colorido)' },
  { tipo: 'sankey', id: 'sankey_situacao_alunos_evasao', titulo: 'Situação dos alunos com evasão' },
  { tipo: 'sankey', id: 'sankey_situacao_alunos_final', titulo: 'Perfil dos alunos com situação no final' },
  { tipo: 'sankey', id: 'sankey_evasao_seletor', titulo: 'Com evasão (ordem das colunas à escolha)' },
  { tipo: 'sankey', id: 'sankey_final_seletor', titulo: 'Situação no final (ordem das colunas à escolha)' },

  { tipo: 'utfpr', grupo: 'Streamgraph', id: 'streamgraph_situacao_alunos_utfpr', titulo: 'Situação dos alunos' },
  { tipo: 'utfpr', grupo: 'Streamgraph', id: 'streamgraph_sexo_alunos_utfpr', titulo: 'Alunos por sexo' },
  { tipo: 'utfpr', grupo: 'Streamgraph', id: 'streamgraph_idade_alunos_utfpr', titulo: 'Alunos por faixa etária' },
  { tipo: 'utfpr', grupo: 'Streamgraph', id: 'streamgraph_raca_alunos_utfpr', titulo: 'Alunos por cor/raça' },
  { tipo: 'utfpr', grupo: 'Sankey', id: 'sankey_evasao_seletor_utfpr', titulo: 'Situação dos alunos com evasão' },
  { tipo: 'utfpr', grupo: 'Sankey', id: 'sankey_final_seletor_utfpr', titulo: 'Perfil dos alunos com situação no final' },
]

export const tipos = [...new Set(visualizacoes.map((v) => v.tipo))]

export const caminho = (v) => `/viz/${v.tipo}/${v.id}.html`
