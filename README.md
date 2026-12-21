# Corredor Fiscal

Publicação digital independente sobre mercado financeiro, tecnologia, política brasileira e política internacional com impacto econômico, fiscal ou regulatório.

## Sistema visual e editorial

- **Fundo papel principal** `#FBF7EE` (superfícies `#F2ECE0`, fios leves `#D6CEBC`, borda externa `#F3EDE0`)
- **Barras estruturais** em azul névoa `#DCE6EE` (filete `#9BB1C4` e acento azul-marinho `#1E3A5F`)
- **Tinta** `#1F1D1A` e texto secundário `#524C42`, com verde-esmeralda `#0E7A53` restrito ao ponteiro norte do símbolo e a destaques pontuais em gráficos
- **Tipografia** `DM Serif Display` (masthead e manchetes), `Newsreader` (corpo e linhas-finas), `IBM Plex Mono` (relógios ao vivo, menu, selos e dados tabulares) e `Inter` (apoio em tabelas)
- **Canais** acesso direto no site e perfis em Instagram, X e Facebook (sem RSS e sem newsletter)
- **Conformidade** conteúdo informativo e editorial, sem recomendação de investimento, jurídica ou tributária (Resolução CVM nº 20)

## Estrutura do repositório

- `index.html` capa oficial de produção (grade de jornal em 3 colunas, gráfico com dados reais SEC 10-K e JSON-LD)
- `preview-site.html` ambiente de simulação com inspetor flutuante discreto (`Capa`, `Brasil`, `Artigo` e modo `390px`)
- `artigo-teste-chanceler-v2.html` artigo completo em blocos Semaform com fontes clicáveis, tabela, gráfico SVG, bio do autor e JSON-LD
- `sobre.html` apresentação institucional, autoria e contato
- `politica-editorial.html` critérios de apuração, correções, transparência sobre IA, LGPD e Resolução CVM nº 20
- `assets/css/editorial.css` folha de estilo unificada do sistema editorial (incluindo acessibilidade e impressão)
- `assets/js/clocks.js` atualização progressiva dos horários de Brasília, Nova York, Londres e Pequim
- `assets/marca/` vetores SVG oficiais (`simbolo-corredor-fiscal.svg`, `simbolo-corredor-fiscal-escuro.svg`, `favicon.svg` e `og-corredor-fiscal.svg`) e matrizes em JPG
- `robots.txt`, `sitemap.xml`, `llms.txt`, `_headers` e `site.webmanifest` configurações técnicas de SEO, GEO e segurança
- `identidade-visual.md`, `manual-redacao.md`, `manual-seo-geo.md` e `schema-templates/` documentação editorial e modelos JSON-LD
