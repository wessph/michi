# Plano de implementação do MVP — Michi

* **Versão:** 2 (detalhada)
* **Data:** 4 de dezembro de 2026
* **Base:**
  * Especificação funcional e técnica (seções 2, 11 e 17.3)
  * `packages/contract/CONTRATO.md` v1.2.0
  * Design aprovado
* **Stack:**
  * PostgreSQL 17 + Drizzle
  * NestJS modular em um processo
  * React + Vite, instalável no celular (PWA)
  * Conteúdo em JSON no git
  * `@michi/contract` como fonte única

---

## 1. Objetivo e o que fica fora

O MVP prova que conteúdo, corretor, revisão espaçada, tutor e painel funcionam juntos, num recorte pequeno e rastreável. A quantidade de conteúdo não é a meta.

**Entra:**
* Login de uma conta.
* Telas Hoje, Trilha do MVP, Kana (tabelas de hiragana e katakana com domínio por letra), Lição em 9 passos, Exercício com correção, Revisão, Progresso, Miniprova e Tutor.
* Exercícios nos 6 formatos mínimos, incluindo a frase digitada.
* Revisão espaçada FSRS-6 com um cartão por item e habilidade.
* Domínio por habilidade.
* Tutor com Groq e Gemini gratuitos, com queda graciosa.
* Exportação do progresso, backup diário e instalação no celular.

**Fica fora:**

| Item | Situação |
|---|---|
| Traçado de kana | Continua no design; entra depois |
| Nivelamento | Entra depois |
| Treino JLPT completo, Provas A/B/C e Simulado N5 | Entram depois; a estrutura `ExamDefinition` já suporta |
| Biblioteca, Prática (shadowing, conjugador) | Entram depois |
| Modo offline | Entra depois |
| Várias contas e cadastro aberto | Entram depois |
| Painel do professor para aprovar conteúdo | Por enquanto, a revisão é feita nos arquivos do git |

## 2. Decisões

| Tema | Decisão |
|---|---|
| Hospedagem | Local com Docker Compose até o fluxo completo passar nos testes; depois, servidor no padrão do Modori |
| Ambiente | `APP_ENV=PRIVATE_PROTOTYPE` local e no servidor. Conteúdo não revisado aparece com o selo "não revisado" (V1). A aprovação do professor é um marco separado |
| Correção | Sempre determinística (contrato + kuromoji). O LLM nunca aprova gramática nem cria variante |
| Tutor | Interface `TutorLlmProvider`; ordem `groq,gemini` por variável de ambiente; sem provedor, fica indisponível e o resto segue |
| Lição do complemento | あります/います |
| Chaves | Em `.env` (permissão 600, fora do git); `.env.example` sem chaves |

## 3. Estrutura do repositório

```text
michi/
├── apps/
│   ├── api/                      NestJS
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── config/           leitura e validação do .env
│   │   │   ├── db/               schema Drizzle, migrações, conexão
│   │   │   ├── common/           pipe de validação pelo contrato, filtro de erros
│   │   │   └── modules/
│   │   │       ├── auth/  content/  exercises/  correction/  srs/
│   │   │       ├── progress/  assessment/  tutor/  audit/  health/
│   │   └── test/                 testes com Postgres real (Testcontainers)
│   └── web/                      React + Vite
│       ├── src/
│       │   ├── routes/           hoje, trilha, licao, exercicio, revisao, progresso, prova, tutor, login
│       │   ├── components/       CampoJapones (IME), CartaoCorrecao, ...
│       │   ├── api/              cliente tipado com os tipos do contrato
│       │   └── styles/           tokens do design aprovado
│       └── e2e/                  Playwright
├── packages/contract/            pronto (schemas, tipos, corretor, 86 testes)
├── content/
│   ├── sources/                  fontes e licenças
│   ├── m0-kana/  m1/  n5-complement/  exams/
│   ├── audio/                    arquivos de áudio
│   └── */casos.json              casos de teste de cada exercício
├── scripts/                      content-import, backup, restore
├── docker-compose.yml            desenvolvimento
├── docker-compose.prod.yml       servidor
├── Caddyfile
└── docs/                         este plano, LIMITACOES.md
```

## 4. Etapas

Cada etapa termina com testes passando e uma verificação sua nos pontos marcados como **checkpoint**. Tamanhos: P (pequena), M (média) e G (grande).

### Etapa 0 — Esqueleto ponta a ponta (P)

**Por quê:** o contrato é ESM, importa arquivos `.ts` e não gera JS. O Nest usa decorators e, por padrão, CommonJS. Antes de qualquer regra de negócio, confirmo que tudo se encaixa.

**Tarefas:**
1. Iniciar o git no projeto (commits só quando você pedir).
2. `docker-compose.yml` com Postgres 17 e volume persistente.
3. Criar `apps/api` (Nest) e `apps/web` (Vite + React + TypeScript).
4. Fazer o Nest importar `@michi/contract` e corrigir uma frase com o kuromoji (`POST /v1/_spike/correct`).
5. Fazer o React mostrar o resultado tipado.
6. Rodar uma migração do Drizzle no Postgres.
7. Gerar a imagem Docker da API e conferir que o dicionário do kuromoji é encontrado.

**Escolha decidida aqui, pelo resultado:**
* compilar o contrato para JS;
* rodar o Nest em ESM; ou
* compilar o Nest com SWC.

**Pronto quando:** `docker compose up` sobe banco e API, a tela corrige `わたしはがくせいです。` e os 86 testes do contrato continuam passando.

**Resultado (4/12/2026): concluída.**
* **Escolha:** o contrato passou a ser compilado para JS ESM (`tsc -p tsconfig.build.json`, com `rewriteRelativeImportExtensions`). O Nest é compilado com SWC para CommonJS e carrega o contrato por `require(esm)`, que o Node 24 suporta. Os testes do contrato continuam rodando direto no `.ts`.
* **Portas:** Postgres em 127.0.0.1:5434 e API em 3100, porque 5432 e 3000 já são usadas pelo outro projeto.
* **Imagem da API:** `pnpm deploy`, 304 MB. Aplica as migrações ao subir; o dicionário do kuromoji é encontrado dentro do container.
* **Testes:** 86 do contrato e 7 de ponta a ponta da API (health e quatro correções).

### Etapa 1 — Banco e importação de conteúdo (M)

**Tabelas:**

| Tabela | Campos principais | Observação |
|---|---|---|
| `users` | id, email, password_hash (argon2), created_at | Uma conta no MVP |
| `sessions` | id, user_id, expires_at | Cookie httpOnly, SameSite=Lax |
| `sources` | id, payload jsonb, usage_scope | Fontes e licenças |
| `content_items` | **(id, content_version)**, content_type, canonical_key, module_code, workflow_status, publication_authorized, payload jsonb, content_hash, imported_at | O payload é o JSON validado pelo contrato |
| `content_prerequisites` | item_id, item_version, prerequisite_id | Checagem de ciclo na importação |
| `lesson_progress` | user_id, lesson_id, passo atual, concluída em | |
| `attempts` | id, user_id, exercise_id, exercise_version, request jsonb, result jsonb, result_code, is_correct, normalization_profile, analyzer_profile, created_at | Guarda a entrada original sem alterar |
| `attempt_flags` | attempt_id, tipo (`TYPO`, `MY_ANSWER_IS_RIGHT`), nota, situação | Botão "minha resposta também está certa"; fila de revisão |
| `hint_log` | user_id, exercise_id, nível da dica, created_at | Registrado no servidor |
| `srs_cards` | id, user_id, item_id, skill, estado FSRS jsonb, due_at | Único por (usuário, item, habilidade) |
| `srs_reviews` | card_id, rating, rating_source, attempt_id, reviewed_at, log jsonb | |
| `exam_attempts` | user_id, exam_id, versão, início, entregue em, result jsonb | |
| `tutor_messages` | user_id, conversa, papel, conteúdo jsonb, provedor, modelo, unreviewed_evidence, created_at | |
| `audit_log` | ator, ação, entidade, id, versão, detalhe jsonb, quando | Importações, aprovações, revisões |

**Domínio por habilidade:** calculado a partir de `attempts` e `srs_reviews` por consulta. Vira tabela materializada só se ficar lento.

**Importação (`pnpm content:import`):**
1. Lê `content/**/*.json`.
2. Valida pelo schema do contrato e pelo validador semântico.
3. Confere fontes, pré-requisitos e ciclos.
4. Calcula o hash de cada item.
   * Hash igual: não faz nada.
   * Hash diferente num item não aprovado: atualiza a versão atual.
   * Hash diferente num item aprovado: cria a versão +1 em `SELF_CHECKED`. Nunca sobrescreve uma versão aprovada.
5. Registra tudo em `audit_log`. Para no primeiro erro, sem gravar nada (uma transação).

**Testes:**
* importação idempotente;
* recusa de item inválido;
* criação de versão;
* tentativa antiga continua apontando para a versão corrigida.

### Etapa 2 — Conteúdo do MVP (G, a maior)

**Unidades:**

| Unidade | Id | Conteúdo |
|---|---|---|
| Kana completo | `M0` | **Hiragana e katakana completos:** 46 básicos de cada; dakuten e handakuten (が, ぱ… 25 de cada); sons combinados (きゃ… 33 de cada); っ pequeno; vogais longas (おう/ええ no hiragana, ー no katakana); katakana estendido para palavras estrangeiras (ファ, ティ, ウィ, ヴ…). Cerca de 230 itens `KANA`, com pares mínimos |
| Lição 1 | `M1`, tópico 1 | Frases afirmativas com は e です, como na apostila 1 (substantivos e adjetivos い: ほん, くるま, おおきい, たかい, おいしい…) |
| Lição 2 | `M1`, tópico 2 | Pergunta com か, はい/いいえ, なに/だれ |
| Complemento 6 | `N5_COMPLEMENT` | あります/います: existência (場所にものがあります) e localização (ものは場所にあります), animado × inanimado, うえ/した/なか/となり/まえ/うしろ |

**Kana em blocos, na ordem do design:**
1. Hiragana あ–そ, た–ほ, ま–ん.
2. Dakuten e handakuten, sons combinados, っ e vogais longas.
3. Prova de hiragana: 20 respostas digitadas, 10 min.
4. Katakana pelas mesmas linhas, depois o estendido.
5. Prova de katakana e sons: 30 respostas digitadas, 15 min.

Os exercícios de kana são **gerados a partir dos itens** por um script, não escritos à mão:
* reconhecer a letra pelo som;
* digitar a leitura;
* distinguir pares parecidos (シ/ツ, ソ/ン, ぬ/め, わ/れ/ね);
* ler palavras reais já do vocabulário;
* pares mínimos de som (おばさん/おばあさん, きて/きって).

Cada letra vira cartão de revisão na habilidade `KANA`. No treino de katakana, o katakana é exigido; a regra de aceitar hiragana vale só nas frases (D1). O traçado continua fora do MVP: é opcional pelo dossiê e fica para depois.

**Pré-requisitos de あります/います:** に e が ainda não foram ensinados (tópico 8 e lição 7 do complemento). A lição os apresenta dentro dos dois padrões, sem ensiná-los por inteiro.

**Contrato:** sobe para 1.2.1 para aceitar `module_code` `N5_COMPLEMENT`.

**Quantidades:**
* cerca de 30 palavras;
* 9 kanji em palavras (日, 本, 人, 学, 生, 先, 上, 下, 中);
* 1 texto curto (até 80 caracteres: "o meu quarto");
* 3 áudios.

Os áudios são gerados por voz sintética (TTS, ex.: o modelo de voz do Gemini) e permitidos só no protótipo privado (V8). Na lição, são marcados como voz provisória.

**Base: `context/fontes-lidas.md`.** Os exercícios atacam os erros reais registrados nas suas anotações e na Prova 1:
* katakana em hiragana;
* kana pequeno;
* っ;
* を com palavra de tempo;
* です faltando;
* tempo fora do lugar.

Cada erro tem caso de teste e feedback próprio.

**Exercícios escritos à mão (cerca de 26, além dos de kana gerados), nos 6 formatos mínimos:**

| Formato | Tipo no contrato | Qtde |
|---|---|---|
| Reconhecimento de kana ou leitura de kanji | `KANA_RECOGNITION`, `KANJI_READING` | 5 |
| Vocabulário no contexto | `VOCABULARY_CONTEXT` | 4 |
| Completar partícula | `PARTICLE_CLOZE` | 4 |
| Ordenar blocos | `SENTENCE_ORDERING` | 3 |
| Frase digitada em japonês | `JP_PRODUCTION` | 6 |
| Compreensão: escuta e leitura | `LISTENING_CHOICE`, `TEXT_INFORMATION_RETRIEVAL` | 4 |

O ordenar blocos e a escolha ficam no Treino. Nas lições, a frase digitada é o formato principal, como no design.

**Provas de kana:** as duas acima, com respostas digitadas e mínimo interno de 70%.

**Miniprova das lições:** cerca de 12 questões, em três seções: vocabulário e kanji, gramática e leitura, escuta. A escuta é relatada à parte, com mínimo interno de 70% por seção (V4).

**Para cada exercício:**
* `answer_policy`;
* `canonical_reading_kana`;
* slots com âncoras em kanji e em kana;
* variantes aceitas (ex.: sujeito omitido, こーひー → コーヒー) e proibidas;
* enunciado em português e dicas em 3 níveis.

**Casos de teste:** cada exercício tem um arquivo de casos com, no mínimo, a resposta certa, uma variante, um erro típico (partícula, animado × inanimado, ordem) e uma resposta ambígua. O `vitest` roda todos com o corretor de verdade.

**Checkpoint:** você lê as lições e os exercícios num relatório gerado (`docs/conteudo-mvp.md`) e aponta erros antes da API.

### Etapa 3 — API (G)

**Rotas:**

| Rota | O que faz |
|---|---|
| `POST /v1/auth/login`, `POST /v1/auth/logout`, `GET /v1/me` | Sessão por cookie; limite de tentativas de login |
| `GET /v1/today` | Lição para continuar, revisões vencidas por habilidade, sequência de dias, meta |
| `GET /v1/trail` | Unidades do MVP e o estado de cada uma (`MVP_TRACK` abre as quatro em sequência, começando pelo kana) |
| `GET /v1/lessons/:id` | Os 9 passos com itens, exemplos e ids dos exercícios; selo de revisão |
| `POST /v1/lessons/:id/progress` | Avança o passo; ao concluir, cria os cartões de revisão |
| `GET /v1/exercises/:id` | `LearnerExerciseDTO`, sem gabarito |
| `POST /v1/exercises/:id/hints` | Próxima dica, registrada no servidor |
| `POST /v1/attempts` | Corrige e devolve `CorrectionResult`; grava a tentativa; atualiza o cartão da habilidade do exercício |
| `POST /v1/attempts/:id/flags` | "Erro de digitação" ou "minha resposta também está certa"; vai para a fila de revisão |
| `GET /v1/reviews/queue` | Cartões vencidos, por habilidade |
| `POST /v1/reviews` | Nota de cartão de autoavaliação (`LEARNER_SELF`) |
| `GET /v1/progress` | Domínio por habilidade (`INSUFFICIENT_DATA` abaixo de 10 tentativas) |
| `GET /v1/exams/:id`, `POST /v1/exams/:id/start`, `POST /v1/exams/:id/submit` | Miniprova cronometrada com nota por seção |
| `POST /v1/tutor/messages`, `GET /v1/tutor/status` | Etapa 5 |
| `GET /v1/review-queue` | Respostas em `NEEDS_REVIEW` e contestadas, para você ou o professor |
| `GET /v1/export` | Todo o progresso em JSON |
| `GET /v1/health` | Banco, analisador e provedores do tutor |

**Regras centrais:**
* Toda entrada passa por um pipe que chama `validate(schema_type, body)` do contrato.
* Os erros do portão do corretor viram HTTP 422 com o código.
* O cliente nunca informa dicas, nota nem habilidade: o servidor decide.
* Um cartão por (item × habilidade). Uma tentativa de leitura não mexe no cartão de produção.
* A nota da revisão vem do servidor quando há correção, e nunca é `EASY` (V2). Ver a resposta vale `AGAIN`.
* `NEEDS_REVIEW` não muda o cartão nem tira ponto.

**Testes:** cada rota com Postgres real, incluindo a independência dos cartões, a recusa de gabarito no DTO e a exportação.

### Etapa 4 — Aplicação web (G)

**Telas, conforme o design aprovado:**

| Tela | MVP |
|---|---|
| Login | E-mail e senha |
| Hoje | Continuar lição, revisões vencidas, sequência, meta |
| Trilha | As quatro unidades do MVP; o resto do mapa aparece bloqueado |
| Kana | Tabelas completas de hiragana e katakana com o domínio de cada letra; lições de kana por bloco; provas de kana |
| Lição | 9 passos: Revisão, Situação, Explicação, Exemplos, Vocabulário e kanji, Guiados, Sem apoio, Produção, Avaliação e resumo. Romaji oculto por padrão |
| Exercício | Campo japonês, dicas, envio, cartão de correção com o motivo, a forma de referência e "minha resposta também está certa" |
| Revisão | Fila do dia; frases e cartões por habilidade; botões Errei/Difícil/Bom/Fácil só nos de autoavaliação |
| Progresso | Domínio por habilidade (leitura, produção, reconhecimento, significado, escuta) |
| Miniprova | Cronômetro, seções, nota por seção, gabarito comentado, "revisar o que errei" |
| Tutor | Conversa limitada ao conteúdo; botão "explicar esta correção" no cartão de correção |

**Campo japonês (`CampoJapones`):**
* Usa o IME do sistema.
* Ignora o Enter enquanto `isComposing` e só envia depois de `compositionend`.
* Para quem não tem IME, há um conversor opcional de romaji para kana (biblioteca wanakana). A entrada é enviada já em kana.

**Outros pontos:**
* PWA instalável: manifesto e ícones. Sem modo offline.
* Claro e escuro, sem rolagem horizontal no celular.
* Os tokens visuais vêm do design.

**Testes:**
* Playwright no fluxo kana → lição → exercício → correção → revisão → miniprova;
* IME simulado com `compositionstart`, `compositionupdate` e `compositionend`;
* conferência de que nada é enviado no meio da composição.

**Checkpoint:** você usa a aplicação no PC e no celular, na rede local.

### Etapa 5 — Tutor (M)

**Interface:**
```ts
interface TutorLlmProvider {
  name: string;
  generate(input: { system: string; messages: Msg[]; jsonSchema: object; timeoutMs: number }): Promise<unknown>;
}
```
Implementações: `GroqProvider`, `GeminiProvider`, `OllamaProvider` (opcional) e `UnavailableProvider`.

**Fluxo de uma pergunta:**
1. **Filtro de conteúdo:** `retrievalFilter(APP_ENV)` do contrato define o que pode ser buscado.
2. **Recuperação por id, não por texto:**
   * a lição e o exercício atuais;
   * a correção que está sendo explicada;
   * os itens que você já estudou;
   * `pg_trgm` para trechos em kana e kanji.

   A busca textual do Postgres não separa palavras em japonês, por isso não é usada.
3. **Contexto (`TutorContext`):** o seu estágio (`introduced_kanji_ids`, `mastered_kanji_ids`, gramática e vocabulário estudados).
4. **Evidência:** entra por `wrapEvidence`, dentro de `<retrieved_evidence>`, como dado, nunca como instrução.
5. **Correção:** o `CorrectionResult` vem como dado. A tela mostra a correção determinística, e o tutor só a explica.
6. **Instruções fixas do tutor:**
   * português do Brasil e nível N5;
   * nunca aprovar nem reprovar uma resposta;
   * nunca criar variante;
   * marcar o que está fora do escopo;
   * nenhuma equivalência com a nota do JLPT;
   * furigana conforme os kanji já vistos.
7. **Validação da saída:** modo JSON do provedor, validado contra `TutorResponse`. Se houver evidência não revisada, `unreviewed_evidence: true` e o aviso na tela.
8. **Falhas:**
   * 429, 5xx, 404 inesperado, tempo esgotado ou JSON inválido → passa ao próximo provedor;
   * disjuntor com pausa de 5 minutos por provedor;
   * todos fora → "tutor indisponível agora"; o resto segue igual.
9. **Limite local:** cerca de 10 perguntas por minuto, para não estourar a camada gratuita.
10. **Privacidade:** nada pessoal vai ao provedor (nem nome nem e-mail).

**Testes:**
* provedor falso que devolve 429, 404, JSON inválido e demora;
* filtro de evidência por ambiente;
* tentativa de injeção dentro da evidência;
* aplicação funcionando com o tutor desligado.

Antes de ligar a Groq, conferir os termos de dados dela.

### Etapa 6 — Fechamento local (P)

* `scripts/backup.sh`: `pg_dump` diário com rotação de 14 dias, mais um teste de restauração num banco vazio.
* Exportação do progresso testada.
* `docs/LIMITACOES.md`, por exemplo:
  * nota geral igual à nota do alvo;
  * voz sintética;
  * conteúdo não revisado;
  * analisador falha em frases só em kana (há recurso pela leitura).
* Suíte completa: contrato, conteúdo, API e Playwright.

**Checkpoint:** o MVP fica "tecnicamente pronto".

### Etapa 7 — Servidor (P)

* `docker-compose.prod.yml` com Postgres, API e Caddy. O Caddy cuida do HTTPS, serve o front e os áudios e encaminha `/api`.
* `.env` só no servidor; banco sem porta exposta.
* Backup diário copiado para fora do servidor.
* Monitoramento simples em `/v1/health`.
* Domínio e subdomínio a definir com você.

## 5. Marco separado: aprovação do professor

* O professor revisa as três unidades do MVP: os arquivos e o relatório `docs/conteudo-mvp.md`.
* Cada item aprovado vira `APPROVED` com `reviewed_by`, e a importação registra isso.
* Com pelo menos duas lições aprovadas e rastreáveis, o MVP passa a ser "válido" pelos critérios da especificação.

## 6. Rastreabilidade dos critérios da especificação

| Critério (11.5 / 17.3) | Etapa | Teste |
|---|---|---|
| Fluxo do kana até a lição selecionada | 4 | Playwright, fluxo completo |
| IME não perde caracteres | 4 | Playwright com eventos de composição |
| Pontuação final opcional conforme a política | contrato | TC-01 a TC-06 |
| Variantes cadastradas aceitas | contrato, 2 | TC-12/13, casos do conteúdo |
| Partícula-alvo não é ignorada | contrato, 2 | TC-07 a TC-11, casos de あります/います |
| Resposta gramatical fora do gabarito não é reprovada | contrato | V10: vai para `NEEDS_REVIEW` |
| Erro ambíguo vai para `NEEDS_REVIEW` | contrato | TC-11B e seguintes |
| Cada habilidade cria ou atualiza o próprio cartão | 3 | API: leitura não mexe na produção |
| Tutor recupera só o conteúdo permitido | 5 | filtro por ambiente; não revisado sempre marcado |
| Painel separa as habilidades | 3, 4 | API de domínio + tela |
| Revisão espaçada funcional | 3 | FSRS-6, regras de nota |
| Leitura e áudio dentro do fluxo | 2, 4 | Playwright |
| Pelo menos duas lições aprovadas e rastreáveis | marco 5 | status + `audit_log` |
| Testes automatizados dos casos críticos | todas | contrato + conteúdo + API + e2e |
| Backup e exportação do progresso | 3, 6 | restauração testada; `GET /v1/export` |
| Registro de limitações conhecidas | 6 | `docs/LIMITACOES.md` |

## 7. Riscos

| Risco | Efeito | Resposta |
|---|---|---|
| Contrato ESM × Nest | Build quebrado | Etapa 0 resolve antes de tudo |
| kuromoji erra frases só em kana | Correção errada | Recurso pela leitura (C2) + `NEEDS_REVIEW` + casos de teste por exercício |
| Camada gratuita instável (já vimos 404 e 503 no Gemini) | Tutor falha | Queda para o próximo provedor; tutor nunca bloqueia o estudo |
| Mudança de termos ou limites gratuitos | Tutor sem provedor | Provedores e modelos no `.env`; Ollama como opção local |
| Conteúdo escrito por IA com erro | Aprender errado | Selo "não revisado", checkpoint da etapa 2, marco do professor |
| Kuromoji pesa no servidor (~100 MB de memória) | Servidor pequeno apertado | Medir na etapa 0; carregar uma vez no início |

## 8. Fontes sobre os provedores
* [Termos adicionais da Gemini API](https://ai.google.dev/gemini/terms)
* [Registro e compartilhamento de dados da Gemini API](https://ai.google.dev/gemini-api/docs/logs-policy)
* [Limites da Groq](https://console.groq.com/docs/rate-limits)

**Teste real em 4/12/2026:** as duas chaves funcionaram com resposta em JSON. A Groq respondeu na primeira tentativa. O Gemini gratuito deu 404 e depois 503 antes de responder.
