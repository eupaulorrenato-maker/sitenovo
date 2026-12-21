# Manual de Redação e Edição: Corredor Fiscal

Guia consolidado unindo os 10 documentos de referência (`pt.md`, `slop.md`, `detox.md`, `rule.md`, `hard.md`, `breaking.md`, `inv.md`, `data.md`, `magazine.md`, `assis.md`) com as diretrizes fixas de escrita do projeto. Regras de SEO técnico, títulos, GEO e monitoramento ficam em [manual-seo-geo.md](manual-seo-geo.md).

---

## 1. Hierarquia Quando Dois Guias Divergem

Alguns arquivos originais foram escritos com foco acadêmico em inglês. No **Corredor Fiscal** (português brasileiro), valem estas decisões de desempate:

1. **Títulos e subtítulos:** **sentence case** (`pt.md` vence `RULE-G` de `rule.md`). Maiúscula só na primeira palavra e em nomes próprios. Title Case em português é marcador típico de IA.
2. **Travessões (`—` e `–`) e dois-pontos (`:`):** evitar travessões e evitar dois-pontos no texto corrido. Prefira vírgula, ponto final ou parênteses.
3. **Aspas:** **retas** (`" "` e `' '`), salvo dentro de citação literal copiada exatamente como publicada.
4. **Vocabulário proibido:** a lista fixa do projeto + listas de *hard ban* de `pt.md` e `detox.md` valem sempre. Se uma palavra proibida aparecer em nome oficial de lei ou citação literal, mantém intacta só na citação.
5. **Contração e tom (`RULE-I`):** escolha um registro por peça e segure até o fim. No Radar, seco e direto; nas Análises, adulto, claro e conversacional, sem ficar misturando gíria com linguagem jurídica.

---

## 2. Regras Inegociáveis de Texto (Anti-IA e Clareza)

Fontes: `pt.md`, `slop.md`, `detox.md`, `rule.md`.

### O que proteger acima de tudo (`slop.md`)
- Copie citações diretas literalmente, sem alterar pontuação.
- Preserve fatos, nomes, cargos, datas, números, unidades, comparações e vínculos de causa vs. correlação.
- Nunca invente fonte, dado ou estimativa. Sem verificação, marque `[NÃO VERIFICADO]` e avise.

### O que cortar na hora
- **Muletas e aberturas vazias:** "no cenário atual", "vale ressaltar que", "é curioso notar", "aqui está o que ninguém conta", "vamos analisar", "com o objetivo de", "devido ao fato de", "neste momento".
- **Ganchos dramáticos artificiais:** "por que isso muda tudo?", "e é aí que entra X", "eis a virada", "não é só X, é Y". Faça a afirmação direta.
- **Falsa profundidade e gerúndio raso no fim de frase:** "...destacando o compromisso...", "...refletindo uma mudança...", "...evidenciando o impacto...". Corte ou troque por dado concreto.
- **Tríades forçadas e listas mecânicas:** prefira 2 ou 4 itens reais em vez de forçar 3 adjetivos. Texto com relação de causa vira parágrafo corrido, não lista de bullets (`RULE-A`).
- **Títulos em negrito repetindo o item:** se o rótulo repete o texto, junte em prosa.
- **Conclusões otimistas ou frase-efeito final:** termine no fato, no número ou na implicação real (`RULE-E`).
- **Atribuição vaga:** nunca use "especialistas dizem", "estudos mostram" ou "relatórios indicam" sem nomear quem disse e qual documento (`RULE-H`).
- **Verbos inflados e voz passiva sem motivo:** troque "serve como", "atua como", "conta com", "dispõe de" por **é**, **tem**, **faz**. Nomeie quem agiu sempre que souber (`RULE-02`).
- **Termos inconsistentes e jargão evitável:** definiu a sigla uma vez, mantenha o mesmo termo no texto inteiro sem ficar girando sinônimos (`RULE-F`, `RULE-06`).
- **Excesso de negrito e emojis decorativos:** zero emoji em artigos; negrito só em rótulos funcionais ou dados-chave.

### Como manter ritmo humano (`pt.md` + `rule.md`)
- Misture frases curtas e médias/longas (uma frase longa bem costurada evita texto picotado demais; acima de 30 palavras com várias orações abertas, quebre).
- Não abra duas ou mais frases seguidas com a mesma palavra (`RULE-C`).
- Mantenha sujeito perto do verbo (`RULE-10`). Se enfiar mais de 8 palavras no meio, divida em duas frases.
- Coloque a informação nova e forte no **fim da frase** (`RULE-11`).
- Explique termos técnicos na primeira aparição sem infantilizar o leitor (`RULE-01`).
- Calibre o verbo à força da evidência (`sugere`, `aponta`, `mostra`, `comprova`) sem inflar nem encher de ressalvas empilhadas (`RULE-08`, `slop.md` §9).
- Números no texto: traga o padrão e a magnitude arredondada relevante; deixe séries longas e decimais detalhados na tabela ou gráfico (`RULE-03`).

---

## 3. Manual por Formato do Corredor Fiscal

### A. Radar (`hard.md` + `breaking.md`)
- **Pirâmide invertida:** fato principal e o "e daí?" nos primeiros 25 a 35 palavras. Se cortar do fim pro começo, o texto continua fazendo sentido.
- **Triagem obrigatória em notícia quente:** separe **Confirmado** (fonte primária, documento, órgão oficial), **Reportado sem confirmação** (apuração de outro veículo ou relato isolado) e **Desconhecido**. Só publica como fato o que está na coluna Confirmado.
- **Parágrafos curtos:** 1 a 3 frases. Verbo no passado pro que já ocorreu, presente pro que segue ativo.
- **Atribuição clara:** nome completo e cargo na primeira menção; sobrenome depois.
- **Atualizações e correções:** carimbo de data e hora (`Atualizado às 16:30`). Errou? Publique correção visível no topo, nunca edite em silêncio.
- **Sem especulação:** não publique boato, causa não confirmada ou rumor político sem efeito econômico.

### B. Análises e Bastidores (`inv.md` + blocos Semaform)
- **Ângulo de sistema/documento, não de fofoca:** mostre a falha de regra, o incentivo econômico ou a conta que não fecha.
- **Mapa de fontes e conflitos:** antes de citar alguém, avalie interesse econômico, político ou jurídico na declaração.
- **Cuidado jurídico (difamação):** não atribua intenção ilegal ("falsificou", "mentiu") sem prova documental direta. Relate a diferença objetiva nos registros e dê espaço de resposta ao citado.
- **Estrutura fixa Semaform:** `O fato` (só dado verificável) -> `Nossa leitura` (análise assumida) -> `Espaço pro contraponto` (melhor argumento contrário) -> `Fontes públicas consultadas`.

### C. Dados e Gráficos (`data.md`)
- **Cálculo auditável:** confira fórmulas, base de comparação e períodos completos antes de fechar o número (nunca compare ano parcial com ano fechado sem avisar).
- **Mediana vs. média:** use mediana quando valores extremos distorcerem a média e explique em 1 frase quando aparecer no texto.
- **Legenda de gráfico:** abra direto pelo **achado** (60 a 120 palavras), nunca com "Este gráfico mostra...". Informe período e fonte exata.
- **Alt-text acessível:** descreva tipo do gráfico, ordem dos dados, extremos e tendência em linguagem direta.
- **Limitações honestas:** explique o que o dado **não** responde, sem ressalvas genéricas de IA.

### D. Guias Evergreen
- Resposta objetiva logo abaixo dos subtítulos H2 (bom pro leitor e pra SEO/GEO).
- Exemplos concretos com números ilustrativos claramente rotulados como estimativa.
- Aviso fixo de que conteúdo não substitui analista credenciado, contador ou advogado (CVM nº 20).

---

## 4. Fluxo de Edição Antes de Publicar (`magazine.md` + `assis.md`)

Toda peça passa por esta ordem (sem misturar etapas):

1. **Estrutura:** ordem lógica, abertura sem rodeio, parágrafo fora do lugar.
2. **Detox de IA:** caça a clichês, paralelismo negativo, gerúndios rasos, travessões, Title Case, aspas curvas e palavras proibidas.
3. **Revisão linha a linha em 3 níveis (`assis.md`):**
   - **Tier 1:** erro obrigatório (gramática, regra da casa, atribuição, data/número incoerente).
   - **Tier 2:** inconsistência interna (sigla, unidade, formatação de percentual, tom).
   - **Tier 3:** sugestão opcional (fluidez, corte de excesso, verbo mais preciso).
   - Formato: `[Tier X] [Parágrafo]: "original" -> "correção" | Motivo curto`.
4. **Checagem de fatos (`inv.md` / `magazine.md`):** lista priorizada de alegações com fonte primária. Detox limpa estilo, não corrige alucinação numérica.
5. **Títulos e linha-fina (dek):** gerar de 6 a 8 opções em registros distintos (direto/notícia, analítico e curto pra redes), sem caça-clique nem promessa além do texto.
6. **Destaques (pull quotes):** em peças acima de 800 palavras, selecionar 3 a 5 trechos fortes de pontos diferentes do texto sem entregar a conclusão inteira.

---

## 5. Checklist Rápido Final

- [ ] Sem travessão (`—` / `–`), sem dois-pontos no texto corrido, sem aspas curvas, sem Title Case em H2/H3.
- [ ] Pesquisa feita antes de escrever e ângulo de inbound aplicado conforme a etapa do funil (ToFu descoberta em busca e IA, MoFu profundidade em hub e spoke, BoFu decisão e conversão).
- [ ] Manchete literal e direta em português claro, sem metáfora esperta, sem frase de efeito e sem vírgula remendando dois pontos ou travessão. Qualquer leitor entende quem agiu e qual é o fato em um segundo.
- [ ] Sem palavras proibidas do projeto nem clichês de IA (`pt.md` + `detox.md`).
- [ ] Fato separado de análise (Semaform) e toda afirmação relevante com fonte nomeada.
- [ ] Números conferidos direto no documento original e período comparado de modo justo.
- [ ] Frases com ritmo variado, voz ativa e informação forte no fim da frase.
- [ ] Texto soa como gente real escrevendo pro leitor do Corredor Fiscal.
- [ ] Aviso da CVM nº 20 presente no rodapé.
