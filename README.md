# Link na bio @eufelipe.de (v2)

Página de links para o Instagram do Felipe. Ainda não está no ar. Só publica com o ok dele.

## Pastas

- Fonte, com pastas: `/workspace/linkbio-eufelipe/` (v1 guardada em `v1-backup/`)
- Cópia plana, pronta para o upload no GitHub (que achata pastas): `/workspace/linkbio-publish/`

Na cópia plana, `index.html` aponta para `styles.css`, `page.js` e `perfil.jpg` na raiz. Arquivos: index.html, styles.css, page.js, perfil.jpg, README.md.

## Como navega

O hero fica visível. Os quatro blocos começam fechados, no estilo de uma lista de links: toca no botão para abrir o conteúdo, toca de novo para fechar. Só um fica aberto por vez. Atalhos como `#vagas`, `#lista-espera`, `#teoria-da-casa` e `#wise` abrem o bloco certo.

## Logo da Wise

Arquivo `wise-logo.svg` (e na cópia plana, na raiz): logo oficial baixada de https://wise.com/public-resources/assets/logos/wise/brand_logo.svg (assets públicos da própria Wise). Fica num fundo branco no botão e dentro do bloco. Sem hotlink.

## Blocos (ordem fixa)

1. Prompt de Vagas (R$ 27), oferta completa, checkout Kiwify: https://pay.kiwify.com.br/fMEkQhA (botão no meio e no fim do bloco)
2. Lista de espera do Plano de mudança pra Europa (sem preço e sem promessa)
3. Teoria da Casa: pede nome e WhatsApp, e só depois mostra o botão que abre o Doc
4. O que eu uso aqui: Wise. Omio fica pronto, mas oculto.

## Foto no topo

O hero usa a foto do perfil do Instagram do Felipe (`perfil.jpg`, 150 px, exibida com cerca de 120 px no anel dourado). O monograma (letra F em SVG) fica atrás e só aparece se a foto não carregar.

Para trocar a foto depois, substitua `assets/img/perfil.jpg` na fonte e `perfil.jpg` na raiz da cópia plana (recorte quadrado). Uma foto maior (cerca de 240 px ou mais) fica mais nítida em telas 2x.

## Formulários (Web3Forms)

Os dois formulários usam o mesmo endpoint: https://api.web3forms.com/submit, com a access_key no `page.js` (chave pública por desenho). Os e-mails chegam na caixa do bot `felipeferreirasantos1016-tzygpp@mail.grokbot.com`.

As listas são separadas por campo escondido e assunto do e-mail:

| Formulário | origem | subject |
| --- | --- | --- |
| Plano de mudança | plano-mudanca | Lista de espera Plano de mudança: novo contato |
| Teoria da Casa | teoria-da-casa | Teoria da Casa: novo contato |

Teoria da Casa: depois do envio com sucesso, a página mostra "Liberado. Pode abrir." e o botão com o link do Doc. O link do Doc fica só no `page.js` (constante `CASA_DOC`). Um aviso fica salvo no navegador (localStorage) para quem voltar não precisar preencher de novo.

A planilha "Lista de espera - Plano de mudança" existe no Drive do Felipe (cabeçalho pronto), mas não é preenchida sozinha: https://docs.google.com/spreadsheets/d/1L06gVXm3u4LhG6girniKd7xIzXusQVE_-udNAMB9AvI/edit

Prévias sem enviar nada: `?preview=obrigado` (lista de espera enviada), `?preview=casa` (Doc liberado), ou os dois juntos com `?preview=obrigado-casa`.

## Omio

O card `#omio` está no HTML, mas com o atributo `hidden`. Para ligar depois da aprovação do afiliado:

1. Tire o atributo `hidden` do `<article id="omio">` no `index.html`.
2. Cole o link de afiliado no `href` de `#omio-link` (hoje está `#`).
3. Publique de novo a cópia plana.

## Regras de copy

Sem travessão nem meia-risca. Nunca citar dia de liberação, só "+ bônus". Sem contador, sem escassez falsa, sem depoimento inventado. A prova é só a história do Felipe.

## Prévias

Capturas de 390 px, 2x, em `/workspace/linkbio-eufelipe/previews/`: `phone-*` são da v1, `v2-*` da v2.
