---
layout: ../../Case.astro
title: Heurísticas de Segurança em UX
area: 01 / UX SECURITY · LIVRO EM DESENVOLVIMENTO
next: Padrões enganosos
link: padroes-enganosos
---
Uma pessoa pode confirmar um Pix com a senha correta e, ainda assim, mandar dinheiro para a pessoa errada. O que ela teve a oportunidade de conferir antes de tocar em “Enviar”?

## A jornada como ponto de partida

No livro, proponho acrescentar duas perguntas ao mapa da jornada. Em que momento alguém poderia induzir o usuário ao erro? Que decisão de design poderia ajudá-lo a perceber o risco?

## Exemplo de aplicação

Imagine que o cliente recebeu uma cobrança em nome de uma loja. Ao ler o QR Code, ele vê o nome de uma pessoa física. Na tela de revisão, o valor aparece em destaque e o destinatário fica em letras pequenas.

> Antes de enviar R$ 280,00 para Ana Lima, confira se esse é o nome de quem deve receber o pagamento.

Nesta proposta, valor e destinatário aparecem juntos. A pessoa pode voltar para verificar os dados sem perder o que preencheu. Uma divergência de nome merece atenção e, por si só, não comprova fraude.

## Como avaliar

Em um teste com pagamentos simulados, eu compararia quantas pessoas detectam um destinatário inesperado nas duas versões. Também observaria quantas interrompem pagamentos legítimos. O equilíbrio entre esses resultados é uma questão em aberto.
