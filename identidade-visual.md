# Identidade Visual Oficial: Corredor Fiscal

Documento-base da identidade visual aprovada do **Corredor Fiscal** (`corredorfiscal.com.br`), independente de tecnologia ou framework.

## 1. Referências Visuais
- **Semafor (base principal):** fundo papel-jornal, fios de `1px`, cantos retos (`0px`), grade de jornal em colunas, masthead centralizado e barra de horários.
- **Works in Progress (leitura e calma):** respiro editorial nos artigos longos, hierarquia intelectual e metadados discretos em fonte monoespaçada.
- **Sherwood News (apoio de dados):** disciplina de cor em selos pequenos, gráficos e caixas de ferramenta.

## 2. Paleta Oficial

| Token CSS | Hex | Uso |
| :--- | :--- | :--- |
| `--cf-bg` | `#FBF7EE` | Fundo principal (papel-jornal claro, estilo Semafor) |
| `--cf-surface` | `#F2ECE0` | Caixas de gráfico, tabelas e acompanhamento (redes) |
| `--cf-ink` | `#1F1D1A` | Masthead, títulos, texto principal e faixa escura |
| `--cf-muted` | `#524C42` | Datas, legendas, linhas-finas e textos de apoio |
| `--cf-rule` | `#1F1D1A` | Divisórias principais (`1px` ou `2px`) |
| `--cf-rule-soft` | `#D6CEBC` | Divisórias internas leves (`1px`) |
| `--cf-navy` | `#1E3A5F` | Cor de acento principal (azul-marinho) |
| `--cf-on-navy` | `#FFFFFF` | Texto sobre fundo azul-marinho |
| `--cf-navy-soft` | `#DAE2EC` | Fundo suave de selos secundários |
| `--cf-bar-bg` | `#DCE6EE` | Barras estruturais oficiais em azul névoa (relógios, menu, títulos de coluna/seção, cabeçalho de tabela e contraponto) |
| `--cf-bar-accent` | `#1E3A5F` | Borda superior e rótulo das barras em azul névoa |
| `--cf-bar-rule` | `#9BB1C4` | Filete inferior e contorno das barras em azul névoa |
| `--cf-emerald` | `#0E7A53` | Verde-esmeralda pontual (ponteiro norte do símbolo e dado de destaque) |

```css
:root {
  --cf-bg: #FBF7EE;
  --cf-surface: #F2ECE0;
  --cf-ink: #1F1D1A;
  --cf-muted: #524C42;
  --cf-rule: #1F1D1A;
  --cf-rule-soft: #D6CEBC;
  --cf-navy: #1E3A5F;
  --cf-on-navy: #FFFFFF;
  --cf-navy-soft: #DAE2EC;
  --cf-bar-bg: #DCE6EE;
  --cf-bar-accent: #1E3A5F;
  --cf-bar-rule: #9BB1C4;
  --cf-emerald: #0E7A53;
}
```

## 3. Tipografia Oficial (Google Fonts, gratuita)
- **Masthead, títulos e manchetes:** `DM Serif Display` (peso `400`, impacto editorial forte)
- **Corpo de texto longo e linhas-finas:** `Newsreader` (peso `300` a `500`, leitura confortável em artigos extensos)
- **Metadados, menu, datas, selos, fontes e calculadoras:** `IBM Plex Mono` (`400`, `500`, `600`, números tabulares)
- **Apoio pontual de interface:** `Inter` (`400`, `500`, `600`)

## 4. Geometria e Regras de Layout
- **Cantos retos (`border-radius: 0px`)** em botões, selos, caixas, campos e imagens.
- **Zero sombra projetada (`box-shadow: none`)** no site. Separação feita só por fios de `1px` e contraste de superfície.
- **Desktop:** grade de 3 colunas estilo jornal (`No Radar` à esquerda, `Capa` larga ao centro, `Bastidores` + `Acompanhe` com redes à direita).
- **Mobile (`390px`):** coluna única, ordem priorizando `Capa` primeiro, seguida de `No Radar`, `Bastidores` e `Guias`, mantendo menu em faixa rolável horizontal no topo.

## 5. Marca Oficial, Símbolo e Redes Sociais
- **Wordmark:** `CORREDOR FISCAL` em `DM Serif Display`, caixa alta, espaçamento aberto (`letter-spacing: 0.08em`).
- **Símbolo oficial (bússola + olho + `$`):** une direção de mercado, visão analítica e foco financeiro.
  - **Versão principal detalhada** ([logo-principal-bussola-detalhada.jpg](assets/marca/logo-principal-bussola-detalhada.jpg)): traço fino com marcações de bússola e ponteiro norte em verde-esmeralda (uso em capas, selos grandes, aberturas de relatório e rodapé).
  - **Versão reduzida / ícones** ([logo-aplicacoes-reduzidas.jpg](assets/marca/logo-aplicacoes-reduzidas.jpg)): traço mais grosso e aro simplificado em 4 aplicações aprovadas (tinta escura em fundo claro, branco em fundo preto, branco em azul-marinho e creme em verde-esmeralda escuro). Ideal pro favicon, avatar de Instagram, X e Facebook e assinatura compacta do cabeçalho.
- **Cuidado de produção:** antes de publicar o site e as peças gráficas, vale vetorizar o símbolo em SVG (fundo transparente) mantendo o alinhamento exato do `$` e das pontas da bússola em tamanhos menores (16px a 32px).
- **Artes sem vídeo:** mesmo fundo `#FBF7EE`, barras em azul névoa `#DCE6EE`, fios de `1px`, títulos em `DM Serif Display`, dados em `IBM Plex Mono` e gráficos em `#1E3A5F` + `#1F1D1A` (com verde-esmeralda pontual só em detalhes de variação positiva ou no ponteiro da marca).

## 6. Padrão de Artigo e Distribuição
- Blocos rotulados transparentes nas análises (`O fato`, `Nossa leitura`, `Espaço pro contraponto`, `Fontes públicas consultadas`).
- **Sem RSS e sem newsletter no momento:** distribuição concentrada nas redes sociais (Instagram, X e Facebook), sem formulário de e-mail e sem feed RSS. A faixa escura da capa fica reservada à apresentação institucional do projeto e navegação para análises e editorias.
- Faixa obrigatória no rodapé: *"Conteúdo informativo e editorial; não constitui recomendação de investimento, jurídica ou tributária."*
