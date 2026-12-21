# Manual de SEO, GEO e Distribuição: Corredor Fiscal

Consolidação prática dos guias `seo-audit`, `technical-seo`, `on-page-and-content`, `title-tags`, `rankings-push`, `ai-seo` e `ai-writing-detection` voltada ao **Corredor Fiscal** (publicação editorial brasileira, 100% digital e em português).

> **Fora de escopo no lançamento:** `international-seo` e `local-seo` ficam guardados apenas caso surjam edições em outros idiomas ou operação física no futuro.

---

## 1. Prioridade de Execução

1. **Rastreio e indexação** (Googlebot e Bingbot encontram e indexam tudo?)
2. **Base técnica** (HTML inicial limpo, rápido, seguro e bom no celular)
3. **On-page e arquitetura** (title, H1, canonical, links internos e tópicos sem canibalização)
4. **Qualidade e extratibilidade** (E-E-A-T, fontes primárias, respostas diretas e dados)
5. **Autoridade e presença externa** (links, menções e consenso fora do site)

---

## 2. Base Técnica Obrigatória (`seo-audit` / `technical-seo`)

- **Canonical e URL limpa:** 1 URL canônica auto-referente por peça, letras minúsculas, hifens, sem parâmetros inúteis, protocolo HTTPS e padrão fixo de `www` e barra final.
- **Sitemaps e `robots.txt`:** XML sitemap só com URLs canônicas indexáveis (cadastrar no **Google Search Console** e no **Bing Webmaster Tools**, pois ChatGPT e Copilot usam índice baseado no Bing). Ao testar sitemap, checar status HTTP de pelo menos 1 URL por template.
- **Profundidade:** páginas relevantes a até 3 cliques da Home.
- **Core Web Vitals:** **LCP < 2,5s**, **INP < 200ms**, **CLS < 0,1**. Atenção ao carregamento das fontes (`DM Serif Display`, `Newsreader`, `IBM Plex Mono`) e dimensões fixas em imagens/gráficos.
- **HTML semântico renderizado:** texto principal visível direto no HTML inicial (nunca depender só de JavaScript pesado). Usar `<main>`, `<nav>`, `<article>`, `<button>` e hierarquia correta de títulos.
- **Mobile:** layout responsivo no mesmo endereço (sem `m.`), zero rolagem horizontal, alvos de toque confortáveis e mesmo conteúdo do desktop.
- **Segurança:** HTTPS válido, sem conteúdo misto e sem sequestro do botão Voltar por scripts ou anúncios futuros.
- **Schema real (atenção às mudanças de 2026):**
  - Usar: `NewsArticle` (Radar), `Article` (Análises e Guias), `BreadcrumbList`, `Organization`.
  - **Não criar expectativa de rich result:** Google encerrou rich results de `FAQPage` em **7 de maio de 2026** e de `HowTo` em **setembro de 2023**. FAQ visível no texto segue útil ao leitor e à leitura por IAs.
  - Nunca auditar schema só com `curl`/`web_fetch` (eles não veem JSON-LD injetado por JS). Validar no navegador ou no Google Rich Results Test.

---

## 3. On-Page, Títulos e Freshness (`on-page-and-content` / `title-tags`)

- **Antes de escrever o `<title>`:** pesquisar o termo no Google e olhar formato premiado (guia, análise, comparação), termos esperados e lacuna que nenhum concorrente cobre.
- **Fórmula de `<title>`:** `[Busca principal] + [ganho concreto ou recorte] + [Corredor Fiscal só se ajudar]`.
  - Tamanho ideal: **50 a 60 caracteres** (palavras decisivas nos primeiros 50).
  - Em **sentence case** (padrão PT-BR do `manual-redacao.md`).
  - Nunca repetir `<title>`, nunca enfiar palavra-chave à força e **nunca trocar o slug da URL só por causa de ano**.
- **Alinhamento:** `<title>`, `H1` (1 por página), `URL` e `meta description` (150 a 160 caracteres) apontando ao mesmo tema.
- **Hierarquia:** `H1 -> H2 -> H3` sem pular nível nem usar heading só por estética.
- **Links internos:** nenhuma página órfã. Toda peça nova recebe **pelo menos 3 links** de páginas já existentes com âncora descritiva.
- **Imagens:** formato WebP, nome de arquivo descritivo, `alt` fiel ao conteúdo, dimensões declaradas e carregamento preguiçoso abaixo da dobra.
- **Freshness honesto e E-E-A-T:**
  - Autor identificado com histórico real, fontes primárias nomeadas e páginas institucionais (`/sobre`, `/contato`, `/politica-editorial`).
  - Alterar data visível de atualização e `dateModified` **somente após revisão real de conteúdo**. Troca de ano, correção de digitação ou republicação técnica não qualificam. Sempre preservar `datePublished` original.

---

## 4. GEO / Visibilidade em IAs (`ai-seo`)

SEO tradicional ranqueia; GEO ajuda o site a ser **citado** em Google AI Overviews, AI Mode, ChatGPT, Perplexity, Claude e Copilot.

### A. Estrutura extraível (sem picotar o texto)
- Definição ou resposta direta logo no primeiro parágrafo (trechos de 40 a 60 palavras costumam funcionar bem isolados).
- Subtítulos `H2`/`H3` espelhando dúvidas reais dos leitores.
- Comparações em **tabela** (melhor que prosa), passos em **lista numerada** e FAQ objetivo em linguagem natural quando couber.
- **Proibido:** criar página separada só "pra IA" ou quebrar o artigo em micro-fragmentos artificiais (Google alerta contra isso).

### B. Autoridade citável (estudo Princeton GEO, KDD 2024)
Referência observada no estudo (não é previsão garantida pro Brasil):
- Citações de especialistas com nome e cargo: **+41%**
- Estatísticas específicas com fonte e data: **+31%**
- Fluência e clareza textual: **+28%**
- Citação de fontes confiáveis com link: **+27%**
- Termos técnicos precisos: **+18%**
- *Keyword stuffing*: **-8%** (prejudica ativamente)

> Melhor combinação prática pro Corredor Fiscal: **texto limpo e fluido (`manual-redacao.md`) + números verificados de fontes primárias + blocos Semaform (`O fato`, `Nossa leitura`, `Espaço pro contraponto`)**.

### C. Presença fora do site e bots de IA
- **Consenso de marca:** manter o mesmo posicionamento do `/sobre` no Instagram, X, Facebook, LinkedIn e eventuais menções externas.
- **`robots.txt` sem confundir tipos de bot:**
  - Padrão aberto com `User-agent: *` liberando descoberta (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `meta-webindexer`).
  - Crawlers de treinamento (`GPTBot`, `ClaudeBot`, `Google-Extended`) são decisão separada: restringir treino não implica necessariamente bloquear citação de busca.
- **`/llms.txt` opcional:** arquivo simples na raiz listando o que é o Corredor Fiscal, editorias e links principais (ajuda motores fora do Google, sem efeito comprovado de ranking no Google).
- **Google Favorites (dez/2026):** substituiu o antigo *Preferred Sources*. Quando o domínio aparecer elegível, vale incluir botão discreto de "Adicionar aos favoritos" pro leitor priorizar o site em Top Stories e superfícies de IA.
- **Escrita humana (`ai-writing-detection.md`):** integrado integralmente ao `manual-redacao.md` (zero travessão, zero verbos/adjetivos inflados de IA e leitura em voz alta antes de publicar).

---

## 5. Checklist de Publicação de Nova Peça (`rankings-push`)

- [ ] `<title>` (50 a 60 chars, sentence case) e `meta description` (150 a 160 chars) exclusivos.
- [ ] 1 `H1` alinhado ao `<title>` e à `URL`.
- [ ] Resposta direta nas 2 primeiras frases (Radar e Guias) ou bloco `O fato` claro (Análises).
- [ ] Canonical auto-referente e página incluída no `sitemap.xml`.
- [ ] Conteúdo visível no HTML inicial e indexável (sem `noindex` perdido nem bloqueio no `robots.txt`).
- [ ] Schema compatível (`NewsArticle` ou `Article`, `BreadcrumbList`).
- [ ] **Pelo menos 3 links internos** saindo de peças relacionadas apontando pra nova página (e 1+ link dela pra um Guia/Análise).
- [ ] Após publicar: pedir indexação **uma vez** no Search Console (sem ficar reenviando).

---

## 6. Rotina de Crescimento e Monitoramento

### Empurrar páginas que já ranqueiam (`rankings-push`)
Olhar janela de **28 dias** no Search Console:
- **Posições 8 a 20 (perto da página 1):** comparar com o top 3 e fazer a **menor mudança que fecha a lacuna** (seção que faltou, resposta direta no topo, dados atualizados ou links internos de páginas fortes).
- **Posições 1 a 5 com CTR baixo:** mexer **só** em `<title>` e `meta description` pra isolar o efeito.
- **Canibalização:** se duas URLs disputam a mesma busca, fundir na melhor e redirecionar (301).
- **Paciência de teste:** aguardar **3 a 4 semanas** antes de julgar ou editar de novo. Sem avanço após 2 rodadas, o gargalo tende a ser intenção de busca ou autoridade externa (links/menções).
- **Ressalva histórica do GSC:** houve erro de log de impressões do Google no período de **13/05/2025 a 27/04/2026** (afetando CTR e posição média, não cliques). Evitar comparações cruzando essa data.

### Monitorar citação em IAs (todo mês, gratuito)
1. Separar 20 buscas relevantes do Corredor Fiscal (sem gastar tempo com glossário raso).
2. Testar em ChatGPT, Perplexity e Google AI Overviews repetindo **3 a 5 vezes** (respostas de IA variam). Registrar **taxa de citação** (ex.: `3/5`) e quem apareceu no lugar.
3. No Google Search Console, acompanhar o relatório de **IA Generativa** (desde **1º de dezembro de 2026**, exibe cliques e CTR médio junto das impressões).

---

## 7. Complemento Técnico e de Entidade (`geo-seo-claude`)

Regras adicionais consolidadas dos arquivos de auditoria GEO, já filtradas pro modelo editorial do **Corredor Fiscal** (itens de agência/CRM como `geo-prospect`, `geo-proposal` e `local-business.json` ficam fora do fluxo):

### A. SSR, IndexNow e Cabeçalhos de Segurança
- **SSR / HTML puro obrigatório:** crawlers de IA (`GPTBot`, `ClaudeBot`, `PerplexityBot`) não executam JavaScript. Sempre validar comparando HTML bruto (`curl`) contra a tela renderizada: texto, H1/H2/H3, links internos e JSON-LD precisam vir direto no HTML inicial.
- **Protocolo IndexNow:** ativar chave na raiz (`/.well-known/`) pra notificar o Bing na hora em que um artigo sai (acelera descoberta no ChatGPT e no Copilot).
- **Cabeçalhos de segurança:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy` e `Permissions-Policy`.
- **Paginação (desempate com regra oficial do Google):** manter **canonical auto-referente em páginas paginadas** (não apontar página 2, 3 etc. pra página 1).
- **Prontidão opcional de agentes:** diretiva `Content-Signal:` no `robots.txt` e suporte a `Accept: text/markdown` caso hospede em Cloudflare no futuro.
- **Alvos de toque e leitura no celular:** mínimo `44x44px` a `48x48px` em botões/links, fonte base >= `16px` e contraste WCAG AA (`4,5:1`).

### B. Citabilidade em Blocos (`geo-citability`)
Checklist de seção antes de publicar **Análises** e **Guias**:
- Abertura respondendo direto nas 1 a 2 primeiras frases (padrão definição `X é...` quando couber).
- Blocos autocontidos (preferência por **134 a 167 palavras** em trechos-chave de referência, sem depender de pronomes soltos do parágrafo anterior como "ele" ou "isso").
- Densidade factual: meta de referência de **3 a 5 dados verificáveis com fonte e data por 500 palavras**.
- Parágrafos curtos (2 a 4 frases, 40 a 80 palavras em média) e 1 subtítulo H2/H3 por bloco de 200 a 300 palavras.
- **Nota sobre `speakable`:** adicionar `SpeakableSpecification` no `Article` apontando pros seletores de resumo (`O fato`, linha-fina e `H2`).

### C. Grafo de Entidade e Templates JSON-LD Prontos
Arquivos prontos em português na pasta `schema-templates/`:
- [organization-corredor-fiscal.json](schema-templates/organization-corredor-fiscal.json): `Organization` + `founder` + `contactPoint` + `sameAs` + `knowsAbout`.
- [article-corredor-fiscal.json](schema-templates/article-corredor-fiscal.json): `Article` + `Person` (autor completo com credenciais, `sameAs`, `alumniOf`, `worksFor`) + `speakable` + `isAccessibleForFree: true` + `inLanguage: "pt-BR"`.
- Completar na implementação com `WebSite` + `SearchAction` (Home) e `BreadcrumbList` (internas), sempre dentro de `<head>` em `@graph` no HTML bruto (nunca injetado só por JS).

> **Desempate de datas (fevereiro vs. dezembro de 2026):** os arquivos antigos ainda tratam `FAQPage` como útil por precaução, mas vale a posição mais atual: Google encerrou rich results de `FAQPage` em maio/2026 e de `HowTo` em 2023. Não conte com eles pra destaque visual; foque em `Article`/`NewsArticle`, `Organization`, `Person` e `BreadcrumbList`.

### D. Menções de Marca Fora do Site (Adaptação Sem Vídeo)
Menções de marca sem link ajudam IAs a reconhecer a entidade. Como o Corredor Fiscal **não produz vídeo**, as prioridades realistas são:
1. **LinkedIn** (página da publicação + perfil do autor com mesma descrição e posicionamento).
2. **Comunidades e fóruns relevantes no Brasil** (Reddit e similares, com participação genuína e sem autopromoção forçada; lembrar que o peso de fóruns oscila a todo ciclo de atualização de IAs).
3. **Imprensa, parcerias e transcrições de podcasts convidados** (texto rastreável com menção ao nome exato `Corredor Fiscal`).
4. **Wikidata / Wikipédia** (meta de médio prazo, apenas quando houver notoriedade externa real; nunca criar artigo sobre si mesmo).

### E. Régua Mensal de Auditoria (0 a 100)
Quando o site entrar no ar, acompanhar evolução mês a mês (`baseline vs. atual`) usando estes pesos:
- **Citabilidade em blocos:** 25%
- **Autoridade e menções externas:** 20%
- **E-E-A-T e qualidade editorial:** 20%
- **Base técnica / SSR / velocidade:** 15%
- **Schema JSON-LD / `sameAs`:** 10%
- **Prontidão por plataforma** (Google AIO, ChatGPT, Perplexity, Gemini e Copilot): 10%

*(Faixas: 90 a 100 excelente | 75 a 89 bom | 60 a 74 regular | 40 a 59 fraco | 0 a 39 crítico.)*

