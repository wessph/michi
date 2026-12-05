# Contrato Canônico de Dados e Regras de Validação — JLPT N5

* **Versão:** `1.2.0` (substitui a `1.1.1`)
* **Data:** 4 de dezembro de 2026
* **Escopo:** JLPT N5 e fundamentos de apoio (`N5`, `BASIC_SUPPORT`)
* **Aplicação:** aplicação web, com front-end em React e back-end em NestJS
* **Documentos de referência:**
  * Dossiê consolidado de revisão da trilha (especificação pedagógica)
  * Especificação funcional e técnica (escopo N5)

> **Precedência.** Os arquivos em `schemas/` são a fonte única dos nomes de campos, enums e restrições. Os tipos TypeScript em `src/generated/types.ts` são gerados a partir deles (`pnpm types`); um teste falha se ficarem desatualizados. O código em `src/` é a **implementação de referência**: define o comportamento que o back-end precisa reproduzir, e os testes em `test/` são a regressão obrigatória.

---

## 0. O que mudou da 1.2.1 para a 1.3.0

* Níveis acima do N5 (módulos 5 a 7 e trilha de kanji): `LevelScope` ganha `N4`, `N3` e `N2`; `JlptAlignment` ganha `N4_REFERENCE`, `N3_REFERENCE` e `N2_REFERENCE`; `ExamKind` ganha `N4_MOCK`, `N3_MOCK` e `N2_MOCK`.
* `module_code` aceita `KANJI`: os grupos da trilha de kanji são lições desse módulo, fora da trilha principal.
* `contract_version` passa a ser `1.3.0` em todos os schemas. Mudança só aditiva; a normalização continua `jp-norm-v1.2.0`.

## 0a. O que mudou da 1.2.0 para a 1.2.1

* `module_code` (lição e prova) aceita também `N5_COMPLEMENT`, o complemento do N5 que vem depois do Módulo 4. Padrão: `^(M[0-9]+(_COMPLEMENT)?|N5_COMPLEMENT)$`.
* `contract_version` passa a ser `1.2.1` em todos os schemas. A normalização não mudou e continua `jp-norm-v1.2.0`.

## 0b. O que mudou da 1.1.1 para a 1.2.0

Cada item traz o problema encontrado, a mudança e o teste que a comprova.

### 0.1 Correções de falhas

| # | Problema na 1.1.1 | Mudança na 1.2.0 | Teste |
|---|---|---|---|
| C1 | A âncora seguinte era comparada com **um** token. Com analisador real, `起きます` chega como `起き` + `ます`, e TC-08 e TC-11A falhavam. | A âncora seguinte é procurada **juntando tokens**, como a anterior, ou pelo lema do primeiro token. | TC-08, TC-11A |
| C2 | Âncoras só em kanji: quem escreve `こうえん` caía em revisão; frases só em kana eram mal segmentadas (`で` lido como auxiliar `だ`). | Slots ganham `preceding_anchor_kana` e `following_anchor_kana`; a âncora casa pela superfície **ou** pela leitura. Quando o token após a âncora não vem marcado como partícula, a partícula é procurada **pela leitura** logo após a âncora (`analysis_fallback: true` no resultado). **Mudança deliberada** em relação à proibição de "indexOf ingênuo" da 1.1.1: a busca é ancorada na posição exata após a âncora, prioriza a partícula esperada e só é usada quando a análise morfológica falha. | N03, N04 |
| C3 | O texto dizia que todo schema tinha `additionalProperties: false`, mas os itens de conteúdo não tinham: o schema aceitava campos inventados, tipo de exercício inventado, variante vazia, pesos somando 4, slot de conjugação como morfológico, modo de entrada inventado e escolha múltipla com texto livre junto. | Bases composáveis sem `additionalProperties`; cada tipo composto fecha com `unevaluatedProperties: false`. `AcceptedVariant`, `AcceptanceCondition`, `ExerciseType`, `InputMode`, `RubricType` e os demais enums passam a existir no schema. `CorrectionRequest` vira `oneOf` com quatro formas fechadas. | Bloco "Regressões" de `schemas.test.ts` |
| C4 | Regras que o JSON Schema não expressa não tinham onde morar. | Validador semântico (`src/semantics.ts`): obrigatórios ⊆ alvo, opcionais ⊆ alvo, pesos da rubrica somando 1, âncora com kanji exige leitura, ids repetidos, gabarito igual à opção correta, blocos de ordenação formando o gabarito, contagem de caracteres do texto. O corretor recusa exercício que falhe aqui. | "Regras semânticas" |
| C5 | A ordem da correção não estava definida; TC-12 (variante) contradizia o slot de は com âncora `私`. | Ordem fixa, seção 5.4: **variantes aceitas antes dos slots**. | TC-12, TC-13 |
| C6 | TC-28 esperava `UNMATCHED_STRUCTURE` quando o verbo seguinte diverge, mas o algoritmo aprovava a partícula. | Com âncora seguinte definida, ela precisa aparecer **depois** da partícula. | TC-28 |
| C7 | 70 avisos no Ajv em modo estrito (falta de `type`, `required` sem `properties`). | Zero avisos; um teste garante. | "Schemas em modo estrito" |
| C8 | Duas fontes: interfaces TypeScript escritas à mão já divergiam do schema. | Tipos gerados dos schemas; teste de sincronia. | idem |
| C9 | Offsets descritos ora como "codepoints UTF-16", ora como "unidades UTF-16". | **Unidades de código UTF-16** sobre `normalized_input` (o índice de string do JavaScript). | — |
| C10 | "40 casos" eram 43 (com A/B). | A suíte cita os 43, mais os novos da 1.2. | seção 7 |
| C11 | Pydantic citado, sem uso com NestJS. | Validação com Ajv no Nest (pipe próprio, sem class-validator, para não duplicar modelos). | — |
| C12 | `scheduler_version: "fsrs-4.5"`, já superado. | `ts-fsrs@6.0.1/FSRS-6` (a biblioteca usa FSRS-7 por padrão; fixamos FSRS-6, que guarda só estabilidade e dificuldade). | "Revisão espaçada" |
| C13 | Segmentação depende do dicionário; tentativas antigas não eram reproduzíveis. | `analyzer_profile` (`kuromoji@0.1.2+mecab-ipadic-2.7.0-20070801`) gravado no resultado e na tentativa. | N07 |

### 0.2 Decisões do aluno incorporadas

| # | Decisão | Como ficou |
|---|---|---|
| D1 | Em frases, aceitar katakana escrito em hiragana e mostrar a forma em katakana. Nos treinos de katakana, exigir katakana. | Nova regra `KATAKANA_AS_HIRAGANA`, sempre com `allowed_for_skills`, que **não pode** conter `KANA` (o schema recusa). Fora da regra, mesma leitura com escrita diferente dá `ORTHOGRAPHY_ERROR` com a explicação. Testes N01, N02. |
| D2 | Lições com frase inteira digitada; formatos do JLPT só no Treino JLPT, nas Provas A/B/C e no Simulado. | `ExerciseDefinition.input_modes` declara os modos aceitos; o corretor recusa modo não declarado (TC-33). A separação entre lição e treino é decisão de conteúdo, não do schema. |
| D3 | Escrever o kanji que souber; o resto pode ir em kana. | `KANA_BEFORE_KANJI_TAUGHT` com lista de kanji liberados; para kanji que o aluno já domina, a forma em kana dá `ORTHOGRAPHY_ERROR` ("use o kanji que você já estudou"). TC-16, N05. |

### 0.3 Decisões tomadas em seu nome (podem ser vetadas)

| # | Decisão | Por quê |
|---|---|---|
| V1 | No ambiente `PRIVATE_PROTOTYPE`, conteúdo `AI_GENERATED` e `SELF_CHECKED` aparece para o aluno com o selo **"não revisado"** (`review_badge: NOT_REVIEWED`), e o tutor pode usá-lo, marcando `unreviewed_evidence: true`. Fora do protótipo, só `APPROVED` + `publication_authorized`. `CHANGES_REQUIRED` nunca aparece. | Sem isso, a aplicação começaria vazia até o professor revisar tudo. |
| V2 | A nota da revisão espaçada vem do **servidor** quando há tentativa corrigida (`rating_source: SERVER_SUGGESTED`, nunca `EASY`), e do **aluno** nos cartões de autoavaliação (`LEARNER_SELF`, pode `EASY`). Ver a resposta antes vale sempre `AGAIN`. | Os botões Errei/Difícil/Bom/Fácil do design só fazem sentido onde não há correção automática. |
| V3 | Variantes aceitas são avaliadas **antes** dos slots. | É o que faz TC-12 e TC-13 conviverem. |
| V4 | Aprovação interna numa prova exige o mínimo (70%) **em cada seção**, não só na média. | Espelha a lógica do JLPT, que exige mínimo por seção, e impede esconder a escuta na média. |
| V5 | Variantes proibidas (`forbidden_variants`) dão `CONTEXT_MISMATCH`. | A 1.1.1 não dizia qual código usar. |
| V6 | `TYPO_ONLY` nunca é produzido automaticamente. Só aparece quando o aluno marca erro de digitação na revisão (`input_error_override`). | Diferenças de kana (っ, vogal longa, dakuten) mudam a palavra e são sempre `ORTHOGRAPHY_ERROR`. |
| V7 | Quando o corretor não tem certeza, o resultado é `NEEDS_REVIEW`: não tira ponto e não mexe na revisão espaçada. O recurso semântico por LLM (`allow_llm_semantic_fallback`) fica para a fase do tutor. | Segue o dossiê: "quando não tiver certeza, avisa em vez de inventar". |
| V8 | Áudio sintético (`recording_type: TTS`) só pode existir no protótipo privado. | O design marca voz sintética como provisória. |
| V9 | O índice de domínio só aparece a partir de **10 tentativas** por habilidade (antes disso, `INSUFFICIENT_DATA`, sem índice). | Igual à tela de Progresso aprovada. |
| V10 | Uma frase que passa em todos os slots obrigatórios mas **difere do gabarito e de toda variante aceita** vai para `NEEDS_REVIEW` (não conta como certa nem como errada). A 1.1.1 dava a entender `is_correct: true` nesse caso. | O corretor não sabe se o resto da frase está certo; o professor ou uma nova variante resolvem. |

### 0.4 Lacunas preenchidas

| Lacuna | Onde |
|---|---|
| Provas A/B/C e Simulado: seções, tempo, nota por seção, escuta separada | `assessment/exam-definition`, `assessment/exam-result` |
| Kana (Módulo 0) com pares mínimos | `pedagogy/kana` (`ContentType.KANA`) |
| Exercício de reescrever | `PromptDirection.JP_TRANSFORM` (exige `prompt_ja` e `prompt_pt`) |
| Exigências por tipo de exercício | escolha múltipla exige exatamente uma opção correta; ordenação exige blocos; escuta exige áudio; busca em texto exige texto; leitura de kanji não aceita entrada latina |
| Domínio por habilidade | `progress/skill-mastery` |
| Registro de dicas | `session/hint-log` |
| Selo de revisão no que o aluno vê | `LearnerExerciseDTO.review_badge` |

---

## 1. Estrutura dos schemas

Todos em JSON Schema 2020-12, com `$id` em `https://michi.local/schemas/v1.2.0/` e `$ref` relativos.

```text
schemas/
├── canonical-envelope.schema.json      # schema_type → payload
├── index.json                          # mapa schema_type → arquivo
├── common/       enums, base-content (BaseContentProperties + Governance), source, example-sentence
├── pedagogy/     grammar, vocabulary, kanji, kana, lesson, text, audio
├── exercises/    exercise-definition, answer-policy, target-slot, accepted-variant,
│                 learner-exercise-dto, learner-text-dto, learner-audio-dto
├── correction/   correction-request, correction-result, slot-evaluation, error-detail, learner-attempt
├── assessment/   exam-definition, exam-result
├── progress/     skill-mastery
├── session/      hint-log
├── srs/          srs-card, srs-review
└── tutor/        tutor-context, tutor-response
```

## 2. Enums

Definidos em `schemas/common/enums.schema.json`. Novos ou alterados na 1.2: `ContentType` (+`KANA`, +`EXAM`), `PromptDirection` (+`JP_TRANSFORM`), `SlotValidationMode` (+`INFLECTION`), `AcceptanceRuleType` (+`KATAKANA_AS_HIRAGANA`), `AllowedScript`, `AmbiguityPolicy`, `RubricType`, `SrsRatingSource`, `ExamKind`, `ExamSectionKind`, `MasteryStatus`, `ReviewBadge`, `TutorMode`, `TutorIntent`, `KanaScript`, `KanaKind`, `PhonologicalContrast`, `TextBand`, `RecordingType`, `SpeedLabel`, `ReadingType`.

## 3. Modelos

### 3.1 Conteúdo e governança
* Todo item de conteúdo compõe `BaseContentProperties` + `Governance` e fecha com `unevaluatedProperties: false`.
* `Governance`: `APPROVED` exige as duas revisões `PASSED` e `reviewed_by`; `publication_authorized: true` exige `APPROVED`; `CHANGES_REQUIRED` exige `review_notes`.
* `canonical_key` em minúsculas com hífens; `id` em UUID; `contract_version: "1.2.0"`.
* `VocabularyItem`: `verb_class` obrigatório para verbo e proibido para o resto; `reading_kana` só kana.
* `KanjiItem`: exatamente um caractere Han; ao menos um exemplo em palavra.
* `KanaItem`: até 3 caracteres kana, tipo (básico, dakuten, yōon, っ, vogal longa, ん), referência de som em português e pares mínimos.
* `TextItem`: `SHORT_80` até 80 caracteres; `MEDIUM_250` e `NOTICE_250` até 250. A contagem confere com o texto (validador semântico).
* `LessonItem`: `estimated_minutes` até 90; `is_transition_content` marca conteúdo que o professor considerar acima do N5; o item continua no N5 (os módulos 0 a 4 e o complemento formam o N5, por decisão do aluno).

### 3.2 DTOs seguros
`LearnerExerciseDTO`, `LearnerTextDTO` e `LearnerAudioDTO` são fechados: qualquer campo de gabarito (`canonical_answer`, `answer_policy`, `is_correct`, `forbidden_variants`, `canonical_reading_kana`, `correct_option_id`, `translation_pt`, `script_ja`, `script_kana`) é recusado pelo schema. Opções e blocos saem embaralhados de forma determinística. O DTO de exercício traz `review_badge`.

### 3.3 Política de resposta, slots e variantes
* `TargetSlot`: partícula exige `MORPHOLOGICAL`; conjugação exige `INFLECTION` e `target_lemma`; `CUSTOM_GRAMMAR_SLOT` aceita `EXACT_TOKEN` ou `MORPHOLOGICAL`. Campos novos: `preceding_anchor_kana`, `following_anchor_kana`, `expected_kana`, `target_lemma`.
* `AcceptedVariant`: `text` obrigatório para `OPTIONAL_TOPIC_OMISSION`, `POLITE_VARIANT` e `EXPLICIT_ALIAS`; `KANA_BEFORE_KANJI_TAUGHT` exige a lista de kanji; `KATAKANA_AS_HIRAGANA` exige `allowed_for_skills` sem `KANA`. `approved_by` passou a ser opcional e `authored_by` obrigatório, porque variantes nascem antes da revisão.
* `ExerciseDefinition`: `input_modes` obrigatório. Com `IME_JAPANESE`, exige `answer_policy` e `canonical_reading_kana` (leitura em kana do gabarito, usada nas regras de kana).

### 3.4 Correção
* `CorrectionRequest`: quatro formas fechadas; o cliente **não** informa dicas.
* `CorrectionResult`: ganha `analyzer_profile` e `feedback_pt` (obrigatório em `VALID_VARIANT`: explica por que a alternativa foi aceita e mostra a forma de referência, como pede a tela de Exercícios). Invariantes no schema: `NEEDS_REVIEW` ⇒ `srs_eligible: false` e `requires_human_review: true`; `srs_eligible` ⇒ nota sugerida, e sem elegibilidade não há nota; `VALID_VARIANT` ⇒ `accepted_variant_id`; `is_correct` é verdadeiro exatamente para `EXACT_MATCH` e `VALID_VARIANT`; a nota sugerida nunca é `EASY`.
* `SlotEvaluationResult`: `SKIPPED_OPTIONAL` proibido em slot obrigatório; `analysis_fallback` indica que a partícula foi achada pela leitura.

### 3.5 Revisão espaçada
`SrsCard` segue o FSRS-6 do ts-fsrs 6.0.1 (inclui `learning_steps`). `SrsReview` ganha `rating_source`; com `SERVER_SUGGESTED`, exige `attempt_id` e `result_code` e proíbe `EASY`; `was_answer_revealed` ⇒ `AGAIN`.

### 3.6 Provas
* `ExamDefinition` (`content_type: EXAM`): tipo (`MODULE_TEST`, `BLOCK_REVIEW`, `N5_PART_A/B/C`, `N5_MOCK`), mínimo interno (padrão 0,7), seções com tempo e exercícios, aviso de que a nota não é do JLPT.
* `N5_MOCK`: exatamente três seções, nesta ordem: vocabulário 20 min, gramática e leitura 40 min, escuta 30 min.
* `N5_PART_C`: precisa de uma seção de leitura e uma de escuta.
* Toda seção de escuta tem `reported_separately: true`.
* `ExamResult`: nota por seção, percentual geral interno, aprovação interna (V4), sem campo de nota oficial.

### 3.7 Domínio e dicas
`SkillMastery`: abaixo de 10 tentativas, `INSUFFICIENT_DATA` e `mastery_index: null`. `HintLogEntry`: cada dica aberta, registrada pelo servidor.

### 3.8 Tutor
`TutorContext` ganha `environment`; fora do protótipo o filtro é obrigatoriamente `["APPROVED"]` com autorização. `TutorResponse`: cada evidência traz `workflow_status`; havendo evidência não aprovada, `unreviewed_evidence: true` e `grammar_status` diferente de `APPROVED_CONTENT` (novo valor `UNREVIEWED_CONTENT`).

## 4. Normalização `jp-norm-v1.2.0`

Igual à 1.1.1, com dois ajustes:
1. Composição incompleta do IME é recusada antes de tudo (`IME_COMPOSITION_INCOMPLETE`, HTTP 422 no Nest).
2. NFC; blocos de katakana de meia largura convertidos por NFKC como bloco inteiro; NFC de novo.
3. Dígitos e **letras latinas** de largura completa viram ASCII (novo: letras, para a allowlist funcionar).
4. Proibido converter hiragana↔katakana, kanji→kana, `っ`→`つ` ou remover `ー`.
5. Espaços: `　` e tabulação viram espaço; `trim`; espaços repetidos colapsados. `IGNORE` remove todos; `PRESERVE_NORMALIZED` mantém um espaço entre blocos em `normalized_input`.
6. Pontuação final: `.`/`?`/`!` equivalem a `。`/`？`/`！`. `STRICT` compara tudo; `OPTIONAL` aceita ausência e recusa pontuação fora da lista (`ORTHOGRAPHY_ERROR`); `IGNORE_TERMINAL` descarta.
7. **Chave de comparação** (novo): `normalized_input` sem espaços e, quando a política dispensa, sem a pontuação final. Espaço nunca muda o sentido de uma resposta em japonês.
8. Offsets em unidades UTF-16 sobre `normalized_input`.

## 5. Corretor

### 5.1 Invariantes
* Slot obrigatório fora de `PASSED` zera o alvo e torna a resposta incorreta; `SKIPPED_OPTIONAL` em slot obrigatório é configuração inválida.
* `PARTICLE_OMITTED` significa que o aluno omitiu a partícula exigida pelo objetivo do exercício, não que a frase seja impossível em japonês falado.
* Partícula → avaliador de partículas; conjugação → avaliador de flexão; nunca o contrário (`SlotConfigError`).

### 5.2 Avaliador de partículas (`src/slots.ts`)
1. Sem âncoras: lacuna isolada; vazio ⇒ `PARTICLE_OMITTED`.
2. Candidatos da âncora anterior, juntando tokens, por superfície ou leitura.
3. Vários candidatos: desambigua pela âncora seguinte logo depois da âncora ou após até dois tokens de partícula.
4. Ainda ambíguo ⇒ `AMBIGUOUS_ANCHOR` (`NEEDS_REVIEW` ou, com `FAIL_TARGET`, `CONTEXT_MISMATCH`).
5. Âncora ausente ⇒ `UNMATCHED_STRUCTURE`, nunca `PASSED`.
6. Fim da frase ou âncora seguinte colada ⇒ `PARTICLE_OMITTED`.
7. Partícula: token(s) marcado(s) como partícula (até dois, para には/では quando esperados); senão, busca pela leitura logo após a âncora, priorizando a esperada (`analysis_fallback`).
8. Nada que pareça partícula ⇒ `UNMATCHED_STRUCTURE` (`WORD_ORDER_ERROR` com `FAIL_TARGET`).
9. Âncora seguinte definida e ausente depois da partícula ⇒ `UNMATCHED_STRUCTURE`.
10. Partícula diferente da esperada ⇒ `PARTICLE_ERROR` (mensagem própria se estiver em `forbidden`).
11. Senão ⇒ `PASSED`.

### 5.3 Avaliador de flexão
Localiza o verbo ou adjetivo pelo lema (`target_lemma`), junta auxiliares e て/で seguintes e compara com `expected`/`expected_kana`. Forma diferente ⇒ `CONJUGATION_ERROR`; lema ausente ⇒ `UNMATCHED_STRUCTURE`, a menos que a forma esperada esteja literalmente no texto (`analysis_fallback`).

### 5.4 Ordem da correção
1. **Portão:** exercício e versão conferem; modo de entrada declarado; composição do IME concluída; validador semântico sem problemas.
2. **Escolha múltipla:** opção correta ⇒ `EXACT_MATCH`; senão, código pelo tipo (`PARTICLE_CLOZE` ⇒ `PARTICLE_ERROR`, `KANJI_READING` ⇒ `READING_ERROR`, `VOCABULARY_CONTEXT`/`KANA_RECOGNITION` ⇒ `LEXICAL_ERROR`, demais ⇒ `CONTEXT_MISMATCH`). **Ordenação:** blocos precisam ser os do exercício; ordem certa ⇒ `EXACT_MATCH`, senão `WORD_ORDER_ERROR`.
3. **Texto:** normalização; vazio ⇒ `INCOMPLETE`; pontuação proibida ⇒ `ORTHOGRAPHY_ERROR`.
4. **Escrita:** romaji fora da allowlist ⇒ `OUT_OF_SCOPE_FORM`; kanji em leitura de kanji ⇒ `READING_ERROR`; escrita não permitida ⇒ `ORTHOGRAPHY_ERROR`.
5. **Exata** ⇒ `EXACT_MATCH` (os slots rodam só para o relatório).
6. **Variante proibida** ⇒ `CONTEXT_MISMATCH`.
7. **Variantes aceitas**, na ordem declarada ⇒ `VALID_VARIANT` (`PARTIAL` vale 0,5 no alvo). As regras de kana não valem com `orthography_mode: STRICT`.
8. **Leitura de kanji** que não bateu ⇒ `READING_ERROR`.
9. **Slots:** o primeiro obrigatório que falha define o código.
10. **Mesma leitura, escrita diferente** (katakana exigido ou kanji já dominado) ⇒ `ORTHOGRAPHY_ERROR`.
11. **Diferença de até 2 kana** na leitura ⇒ `ORTHOGRAPHY_ERROR`.
12. **Sem certeza** ⇒ `NEEDS_REVIEW`.

A nota geral (`overall_score`) acompanha o alvo no corretor de referência; a rubrica com pesos parciais entra quando houver avaliação semântica.

### 5.5 Nota sugerida para a revisão espaçada
`NEEDS_REVIEW` ⇒ não elegível. Errada ⇒ `AGAIN`. Certa com dica registrada no servidor ⇒ `HARD`. Certa sem dica ⇒ `GOOD`. O servidor nunca sugere `EASY`.

## 6. Governança e tutor
1. Item aprovado nunca muda no lugar: a edição cria `content_version + 1` em `SELF_CHECKED`, revisões zeradas e publicação desligada; tentativas antigas continuam apontando para a versão que corrigiu.
2. Publicação: o ambiente precisa estar liberado no item e em todas as fontes; `PRIVATE_ONLY` e `UNKNOWN` bloqueiam a distribuição pública; `PERMISSION_REQUIRED` exige `permission_evidence` (o schema já obriga).
3. Aprovação exige as duas revisões e um grafo de pré-requisitos sem ciclo (busca em profundidade).
4. Visibilidade para o aluno: decisão V1.
5. Tutor: recupera só o que o filtro do ambiente permite; a evidência entra no prompt dentro de `<retrieved_evidence>`, como dado, com qualquer tag de fechamento neutralizada; o modelo nunca anula um erro determinístico de partícula ou conjugação; furigana conforme `introduced_kanji_ids` e `mastered_kanji_ids`.

## 7. Suíte de testes

`pnpm test` em `packages/contract`. **Nenhuma mudança no normalizador, nos avaliadores, nos DTOs, nos schemas ou na governança entra sem a suíte inteira passando.**

### 7.1 Casos da 1.1.1 (43)

| Caso | Arquivo | Observação |
|---|---|---|
| TC-01 a TC-06 | `corrector.test.ts` | — |
| TC-07, TC-08, TC-09A, TC-09B, TC-10 | `corrector.test.ts` | TC-08 só passa com a correção C1 |
| TC-11A | `corrector.test.ts` | Expectativa mantida, mas depende de **V10**: o exercício do teste usa a própria frase como gabarito. Com outro gabarito, o slot continuaria `PASSED`, mas a frase inteira iria para `NEEDS_REVIEW` |
| TC-11B, TC-12, TC-13 | `corrector.test.ts` | TC-12 depende de V3 |
| TC-14 a TC-20 | `corrector.test.ts` | — |
| TC-21 | `corrector.test.ts` | O teste verifica o código `IME_COMPOSITION_INCOMPLETE`; a tradução para HTTP 422 fica no Nest |
| TC-22, TC-34, TC-35 | `schemas.test.ts` | — |
| TC-23A, TC-23B | `schemas.test.ts` | — |
| TC-24, TC-36, TC-37 | `corrector.test.ts` | TC-36: o schema recusa contagem de dicas vinda do cliente |
| TC-25, TC-26 | `corrector.test.ts` | — |
| TC-27 a TC-32 | `corrector.test.ts` | TC-28 só passa com a correção C6 |
| TC-33 | `corrector.test.ts` e `schemas.test.ts` | Recusado no corretor e no schema |
| TC-38, TC-39, TC-40 | `governance.test.ts` | — |

Nenhum resultado esperado da tabela original foi alterado. Duas implementações precisaram mudar para cumpri-los (C1 e C6), e TC-11A depende de V10.

### 7.2 Casos novos da 1.2

| Caso | O que garante |
|---|---|
| N01 | `こーひー` numa frase ⇒ `VALID_VARIANT`, com o katakana no gabarito |
| N02 | `こーひー` num treino de katakana ⇒ `ORTHOGRAPHY_ERROR` |
| N03 | Frase só em kana com âncora em kanji: partícula achada pela leitura; frase aceita como variante |
| N04 | Frase em kana com partícula errada ⇒ `PARTICLE_ERROR` |
| N05 | Kana para kanji já dominado ⇒ `ORTHOGRAPHY_ERROR` |
| N06 | Variante proibida ⇒ `CONTEXT_MISMATCH` |
| N07 | Resultado grava os perfis de normalização e de analisador |
| N08 | Escolha múltipla e ordenação produzem resultados válidos |
| Schemas | Modo estrito sem avisos; tipos gerados em dia; todas as regressões C3; exemplos-base válidos |
| Semântica | Obrigatório fora do alvo, pesos, âncora sem leitura, contagem de caracteres |
| Modelos novos | Kana, katakana nunca na habilidade KANA, reescrever, simulado, prova C, domínio, tutor, revisão espaçada |
| Governança | Visibilidade no protótipo, agendamento FSRS-6, regras de nota, domínio, prova por seção, tutor |

Todo resultado do corretor, toda projeção e todo cartão gerado nos testes também é validado contra o próprio schema.

## 8. Para o NestJS e o React
* O pacote `@michi/contract` fica em `packages/contract` (monorepo pnpm); `apps/api` (Nest) e `apps/web` (React) importam tipos e validadores dele.
* No Nest: um `ValidationPipe` próprio chamando `validate(schema_type, body)`; `CorrectionGateError` vira HTTP 422 com o código; o corretor roda só no servidor.
* No React: usa os tipos gerados e os DTOs; nunca recebe gabarito.
* O analisador (kuromoji) roda dentro do Nest. Trocar de analisador ou de dicionário muda `analyzer_profile` e exige rodar a suíte.
