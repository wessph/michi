# Fontes lidas — material do aluno

* **Leitura concluída em:** 4 de dezembro de 2026
* **Pasta:** `C:\Users\wesle\Desktop\JAPONES`

Este registro responde a três perguntas:
1. O que foi lido e como?
2. O que vai ser aproveitado?
3. Que problemas foram encontrados (para a ficha do professor)?

**Direitos:** todo material de terceiros é **de uso privado** (`usage_scope: PRIVATE_ONLY`). O conteúdo da aplicação é escrito à parte, usando estas fontes como referência de sequência e nível, sem copiar texto ou imagem.

## 1. Inventário

| Arquivo | Como foi lido | Situação |
|---|---|---|
| Nihongo Easy 1, 2, 3 e 4 (25–26 págs. cada) | PDF inteiro, visual (antes nesta conversa) | Lido por inteiro; espinha dorsal dos módulos 1 a 4 |
| Letras – Método eficiente para aprender | Texto | Lido por inteiro |
| Prova de Revisão 1 (NE1) | Texto | Lida por inteiro (25 questões + gabarito) |
| Prova de Revisão 2 (NE2) | Texto | Lida por inteiro (40 questões + gabarito) |
| Prova de Revisão 3.1 (NE3) | Texto | Lida por inteiro (25 questões + gabarito) |
| Prova de Revisão 3.2 (NE3) | PDF inteiro (antes) | Lida por inteiro |
| Resumo da apostila 3 (3.1, tópicos 21–25) | Texto | Lido por inteiro |
| Resumo da apostila 3 (3.2, tópicos 21–30) | Texto | Lido por inteiro |
| Estudo de japonês – Nihongo Easy 1 (.pdf e .docx, mesmo conteúdo) | Texto | Lido por inteiro: **anotações e respostas do próprio aluno** |
| Partículas で, と, に e を | Texto | Lido por inteiro |
| Exercícios – Partículas で, と, に e を | Texto | Lido por inteiro (11 frases + respostas) |
| Lista Kanji N5 (raiz e Materiais complementares: arquivos idênticos) | Visual, 17 págs. | Lida por inteiro: **99 kanji** |
| Tabela de Hiragana | Visual | Lida: 46 básicos com ordem dos traços |
| textbook_kana_all (NHK WORLD-JAPAN) | Visual | Lido: hiragana e katakana completos (básicos, dakuten, handakuten, combinados), com ordem dos traços |
| HIRAGANA.jpg (JapanesePod101) | Visual | Visto: tabela de hiragana com as colunas あ e か destacadas |
| Frases úteis Japão (V1, V2, V3) | Texto | Lidas: a V3 é a mais completa (kanji, kana, romaji, português) |
| Japonês de sobrevivência para viagem | Texto | Lido |
| Diálogo de hotel (check-in) | Texto | Lido |
| Números em japonês (folha) | Texto | Lida |
| Japanese Adjectives Study Guide (.docx) | Texto | Lido: 57 adjetivos + 15 exercícios |
| frases_japones_basico.docx | Texto | Lido: 15 frases do dia a dia |
| Marugoto Elementary 1 (A2) Rikai, 203 págs. | **Escaneado (imagem).** Lidos a capa, a apresentação e o índice completo (págs. 1–12) | **Parcial.** As págs. 13–203 (as 18 lições) não foram lidas página a página |
| Marugoto – áudios da lição 6 (31 MP3) | Lista de arquivos | Não ouvidos (não há como ouvir aqui). São da lição 6, まっすぐ 行って ください (pedir e dar direções) |

## 2. O que mais importa para o MVP

### 2.1 Os erros do próprio aluno (anotações e Prova 1)
São o retrato mais fiel do que precisa de treino e de feedback específico no corretor.

| Padrão | Exemplos das anotações | Uso no MVP |
|---|---|---|
| Palavra estrangeira em hiragana | あにめ, らめん, どらま, あめりか | Confirma a decisão D1: aceitar nas frases e mostrar o katakana; exigir katakana nos treinos de katakana |
| Kana pequeno e grande trocados | きようの (きょう), りよこう (りょこう) | Pares mínimos e exercícios de yōon no Módulo 0; erro de ortografia com explicação |
| っ a mais ou a menos | たっかい (たかい) | Pares mínimos de っ; erro de ortografia |
| Letra faltando | みに (うみに), たかなー (たなか) | Ditado e digitação de palavras |
| を com palavra de tempo | よるを ねます, あさを いきます, あさを おきました | **Caso de teste e dica própria:** あさ/よる/きょう/きのう não levam を. Exercícios do tópico 1 e de あります/います usam palavras de tempo com a partícula certa |
| Palavra de tempo fora do lugar | ８じに きのうしごとしました | Exercício de ordenar blocos com tempo no início |
| です faltando no passado educado | えいがは たのしかった。 | Variante não aceita no modo educado; feedback "falta です" |
| Romaji dentro da frase | RiodeJaneiroに | Lista de romaji permitido vazia por padrão; nome próprio em katakana (リオデジャネイロ) |
| Pergunta no passado com か | "nao consegui fazer sozinho" (Prova 1, questão 19) | Mais exercícios de pergunta (tópico 2) e uma dica em três níveis |
| Regra de grupo verbal simplificada | "る → ます; う → adiciona います" | Fica para o tópico 6, com as exceções (帰る, 入る, 走る) |

### 2.2 Kana completo
* **Fonte da sequência:** tabela de hiragana + NHK (hiragana e katakana completos com ordem dos traços).
* **Conteúdo:** os itens de kana da aplicação são escritos por nós, porque o inventário de letras é fato e não pertence a ninguém.
* **Pronúncia:** o NHK oferece um link de pronúncia por letra, que pode ser citado como referência externa. O áudio não é copiado.
* **Método "Letras":** escrever cada letra 10 vezes lendo em voz alta. Ele aparece no passo de kana como orientação de estudo **fora da tela**, já que o traçado ficou fora do MVP.

### 2.3 Lista de kanji N5 (99 kanji)
* **O que traz:** sequência e exemplos úteis para a trilha de kanji. Os 9 kanji do MVP (日 本 人 学 生 先 上 下 中) estão todos nela.
* **Problemas encontrados**, para o professor (as leituras da aplicação serão conferidas contra dicionário, não copiadas):

| Kanji | Problema |
|---|---|
| 目 | Leitura on dada como ガン; o correto é モク/ボク (ガン é de 眼) |
| 立 | O exemplo é 聞く → きく; deveria ser 立つ → たつ |
| 外 | O significado do exemplo diz "(Beber)"; deveria ser "fora" |
| 気 | Kun dado como いき (que é 息); 気 quase não tem kun |
| 入 | Kun dado como い(る), mas o exemplo usa はいる, e はい(る) não aparece |
| 後 | Kun só のち; falta うし(ろ) e あと, que são os do exemplo |
| 長 | On escrito チヨウ; correto チョウ (ょ pequeno) |
| 上 | On escrito ジョ; correto ジョウ |
| 八 | Kun dado como よう; o comum é や/やっつ (よう só em 八日 ようか) |
| 天, 百, 万 | Kun raros (あまつ, もも, よろず); melhor mostrar あめ/あま e omitir os raros |

### 2.4 Provas de revisão 1, 2 e 3.1
* **O que trazem:**
  * formato: múltipla escolha, verdadeiro ou falso, completar o verbo e tradução;
  * duração de 30 a 45 minutos;
  * gabarito com espaços entre as palavras.
* **Na aplicação:** as questões de tradução viram exercícios de frase digitada nas provas de módulo. O gabarito é guardado sem espaços (política já aprovada).

**Problemas encontrados, para o professor:**

| Onde | Problema |
|---|---|
| Prova 1, questão 1 | Diz que は marca o **sujeito**. は marca o tópico; o sujeito é marcado por が. A explicação simplifica demais |
| Prova 2, questão 7 | Chama こと de "partícula". こと é um substantivo que transforma a oração em substantivo |
| Prova 2, questão 23 | Gabarito みることがすきです. O natural é みるのがすきです (こと aceito, mas menos natural com すき) |
| Prova 3.1, questões 12, 21 e 23 | "Acho que vou estudar/comer/ir" respondido com ～るとおもいます. Para intenção própria, o natural é ～ようとおもいます (tópico 39); ～るとおもいます soa como suposição |
| Prova 3.1, questões 4 e 13 | "Fui para casa comer": いえに食べに行きました. O natural é いえに食べに帰りました |
| Prova 3.1, questão 11 | Gabarito たべたことがある sem です, quando as demais respostas estão no modo educado |
| Prova 3.1, questão 24 | Usa ～と言いました (discurso indireto), que não foi ensinado nos tópicos 21 a 25 |
| Resumo 3.1, tópico 24 | Diz que radical + に行く "indica uma ação futura". Indica **finalidade** do deslocamento |
| Resumo 3.1, tópico 25 | すしを食べるとおもいます traduzido como "Acho que vou comer sushi" (mesmo problema das questões 12, 21 e 23) |

### 2.5 Partículas で, と, に e を (resumo e exercícios)
* **Uso:** base boa para o tópico 8 e para o complemento.
* **Problemas, para o professor:**
  * "Fiz bolo para os meus amigos" → ともだちに ケーキを つくりました. Com つくる, o natural é ともだちの ために.
  * このにちようび → こんどの にちようび.
  * おとうさんに para o próprio pai em frase dita a terceiros → ちちに.
  * ひこうきで 日本へ mistura へ, que não foi apresentado no resumo.

### 2.6 Materiais de viagem e frases
* **O que reúnem:** frases úteis V3, sobrevivência, diálogo de hotel, números e frases básicas.
* **Destino:** a Prática e os cenários do tutor (restaurante, hotel, trem, loja de conveniência), já previstos no design. No MVP, entram só como **vocabulário de apoio** que coincide com as lições (あります: 「Wi-Fiはありますか」, 「こしつはありますか」 são ótimos exemplos de あります).
* **Problemas encontrados:**
  * os PDFs de frases úteis trazem a palavra レストラン corrompida no título da seção;
  * a V1 usa おかんじょう e a V2/V3 usam おかいけい: as duas existem, おかいけい é a mais neutra;
  * em frases_japones_basico, よるに ねます é aceitável, mas よる ねます é mais natural.
* **Guia de adjetivos:**
  * não separa os adjetivos な (しずか, にぎやか, げんき, きれい, ゆうめい, べんり, ひま, かんたん, たいへん, すき) dos adjetivos い. Isso é central para o erro きれいくない;
  * o exercício 14 pede passado (きのうは…) com です no presente;
  * o 11 usa ので, que não foi ensinado.

### 2.7 Marugoto Elementary 1 (A2) Rikai
* **Estrutura:** 9 tópicos e 18 lições. Cada lição tem vocabulário, kanji, diálogo e gramática, leitura (どっかい) e escrita (さくぶん), com testes depois das lições 10 e 18.
* **O que cobre** (pelo índice):
  * ています (morar, trabalhar);
  * なる;
  * から e けど;
  * ～てください;
  * ～てもいいですか;
  * ～たことがあります;
  * ～すぎます;
  * ～たり～たり;
  * あげる/もらう;
  * ～と思います e ～と言いました;
  * comparação com どちら e いちばん.
* **Conclusão importante para o N4:** este volume (初級1, A2) cobre quase o mesmo nível das apostilas 2 e 3, ou seja, **N5 e começo do N4**. Para montar o N4 depois do N5, os volumes certos são o **Marugoto Elementary 2 (初級2, A2)** e o **Pre-intermediate (初中級, A2/B1)**. O volume 1 serve como revisão em contexto e como fonte de diálogos e leituras graduadas.
* **Leitura completa:** as 191 páginas restantes estão em imagem. A leitura delas fica para o planejamento do N4, quando forem usadas. Ler tudo agora ocuparia muito espaço sem mudar o MVP.

## 3. O que muda no plano por causa desta leitura
1. **Exercícios do MVP voltados aos seus erros reais:**
   * katakana escrito em hiragana;
   * kana pequeno;
   * っ;
   * を com palavra de tempo;
   * です faltando;
   * ordem do tempo na frase.

   Cada um ganha caso de teste e feedback próprio.
2. **Ficha do professor:** recebe as listas de problemas das seções 2.3 a 2.6.
3. **Fontes registradas** em `content/sources/` com `usage_scope: PRIVATE_ONLY`: apostilas, provas, NHK, JapanesePod101, Marugoto e Japan Foundation.
4. **N4:** usar Marugoto Elementary 2 e Pre-intermediate, não só o volume 1.
