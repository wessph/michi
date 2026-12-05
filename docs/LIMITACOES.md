# Limitações conhecidas do Michi (MVP)

O que o app ainda não faz bem, ou faz de um jeito simplificado. Vale ler antes de confiar numa nota ou numa correção.

## Conteúdo

* **Tudo ainda é "não revisado".** O conteúdo foi escrito com IA. Ele passou pelo validador do contrato e por 219 casos de teste do corretor, mas ainda não pelo professor. O app mostra a etiqueta "não revisado" até a aprovação.
* **A trilha mostra a estrutura inteira do design, mas pouco conteúdo existe:** o módulo 0 completo (kana), duas lições do módulo 1, uma lição do Completar o N5 e a miniprova. Os outros tópicos e provas aparecem como "Em preparação" e vão ser escritos em lotes, módulo por módulo.
* **Treino JLPT, Exercícios e Biblioteca** usam só o conteúdo das lições que você já abriu ou liberou; com pouco conteúdo, algumas seções ficam vazias.
* **A palavra do dia** está preenchida até 8/12/2026 com 4 palavras verificadas em duas fontes. As próximas dependem da skill `palavra-do-dia`.
* **O traçado das letras na tela é só treino:** o app não confere o desenho nem anima a ordem dos traços. A contagem de 10 vezes fica no aparelho.
* **"Ouvir" usa a voz do navegador** quando não há áudio gravado (quase sempre). A qualidade depende do aparelho; em alguns navegadores a voz é gerada num serviço do fabricante, que recebe só o texto japonês.
* **A gravação da sua voz (Prática)** fica no aparelho e some ao sair da tela; não há comparação automática.

## Correção

* **O corretor não julga significado.** Uma frase japonesa correta, mas diferente da esperada, vai para "revisão humana" (`NEEDS_REVIEW`) e não conta como erro. As trocas mais prováveis, como 先生 × 学生 ou antônimos, estão cadastradas como formas que não servem.
* **Erro de digitação logo depois de は** (por exemplo おきい no lugar de おおきい) vai para revisão humana, em vez de virar "quase: confira a escrita". A versão 1.3 do contrato vai tratar isso.
* **Frases só em kana** dependem da segmentação do kuromoji. Nos testes ela acertou, mas pode errar em frases novas. Na dúvida, o app manda para revisão humana, nunca marca como erro.
* **Nota geral = nota do alvo.** Ainda não existe rubrica parcial: um exercício vale 1 (certo) ou 0 (errado).
* **"Minha resposta também está certa"** só registra o pedido. Quem decide é o professor, e por enquanto não há uma tela para ele aceitar ou recusar.

## Provas e progresso

* **As provas são internas.** O mínimo de 70% por seção é uma regra do app e não equivale à nota do JLPT.
* **O tempo usado por seção é estimado** pela divisão do tempo total, porque as seções correm em sequência.
* **"Revisão humana" conta como erro dentro da prova.** Dá para marcar a questão para o professor conferir.
* **O índice de domínio por habilidade** só aparece depois de 10 tentativas. É experimental: 60% acerto recente e 40% retenção estimada.

## Áudio e tutor

* **Os 3 áudios usam voz sintética** (Gemini TTS) e servem só para o protótipo pessoal. O áudio lento foi pedido com "leia devagar" e precisa ser ouvido para conferir se a instrução não foi lida junto.
* **O tutor depende de serviços gratuitos** (Groq e Gemini). Se os dois falharem, ele mostra "indisponível agora" e o resto do app continua funcionando.
* **O tutor não corrige.** A frase que ele sugere vem marcada como sugestão. A correção oficial é sempre a do app.
* **No Gemini gratuito, o Google pode usar as perguntas** para melhorar os produtos dele, inclusive com leitura humana. Por isso o tutor nunca envia nome, e-mail ou outros dados pessoais.

## Técnica

* **Uma conta só.** Não há cadastro nem recuperação de senha: a conta é criada pelo `.env` ou pelo comando `user:create`.
* **Offline parcial.** O app instalado abre sem internet, mas estudar precisa do servidor: as respostas são corrigidas lá.
* **O backup é local** (`scripts/backup.sh`, guarda 14 dias). No servidor, ele precisa ser copiado para fora da máquina (etapa 7).
* **Para trocar o conteúdo** é preciso importar de novo e reiniciar a API, ou chamar `POST /v1/content/reload`.
