---
layout: ../../Case.astro
title: Analisador de textos
area: 03 / UX WRITING · FERRAMENTA DE REVISÃO
next: Heurísticas de Segurança em UX
link: ux-security
---
“Não foi possível processar sua solicitação.” O sistema informou que algo falhou. Quem lê ainda precisa descobrir o que fazer.

## O problema de revisão

Desenvolvi o analisador para apoiar a revisão de mensagens em interfaces. Um dos desafios é distinguir uma frase difícil de ler de uma frase simples que omite informações essenciais.

## Exemplo de revisão

Imagine um envio de documento que falhou porque o arquivo ultrapassou o limite de tamanho. Se o sistema conhece a causa e aceita até 5 MB, a mensagem pode ser específica.

> O arquivo tem mais de 5 MB. Escolha um arquivo menor e tente novamente.

A revisão troca “solicitação” por “arquivo”, informa o limite e explica como continuar. Se a causa for desconhecida, essa sugestão deve ser descartada.

## O papel de quem escreve

Este exemplo ilustra o critério de revisão. Para aprovar a mensagem, quem escreve precisa conferir o estado real da interface, a regra de negócio e as ações disponíveis naquela tela.
