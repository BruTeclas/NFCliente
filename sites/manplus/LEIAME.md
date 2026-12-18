# Site Manplus · Unindo soluções

Nova versão do site **manplus.com.br**: uma página única com o mesmo conteúdo do site atual, mais organizada e pronta para celular.

## O que tem na página

1. **Topo:** telefone, WhatsApp, e-mail e menu fixo com o botão "Solicitar orçamento".
2. **Abertura:** título, botões de orçamento e WhatsApp, números da empresa (desde 2008, +20 mil atendimentos) e fotos dos serviços.
3. **Em que podemos te ajudar?** Os 4 serviços com os ícones do site atual, que ficam vermelhos ao passar o mouse.
4. **Controle de pragas:** desinsetização, desratização, descupinização e manejo de pombos e morcegos, com foto e a lei.
5. **Limpeza de caixas d'água (ECOLIMPBOX):** texto, vídeo e o prazo de 180 dias.
6. **Análise de água e efluentes:** as etapas (coleta no local, análise em laboratório, resultado digital) com uma foto em destaque, e os cartões de análise de água, de efluentes e regularização de poços, com a lei.
7. **Sanitização:** texto e vídeo; "O que a sanitização combate" (bactérias, vírus, ácaros e fungos, com ilustrações); "Por que sanitizar" (benefícios) e "Onde aplicamos" (residências, condomínios, comércios e escritórios, indústrias).
8. **Quem somos:** texto, vídeo institucional e os compromissos da empresa.
9. **Fale conosco:** WhatsApp, telefone, e-mail, endereço (abre o Google Maps) e formulário.
10. **Rodapé** com os serviços e os contatos, e no celular uma barra fixa com **WhatsApp · Ligar · Orçamento**.

## Fotos e vídeos usados (todos do site atual)

| Arquivo novo | Arquivo no site atual |
|---|---|
| `images/logo-manplus.png` | `images/logo.png` |
| `images/servicos/desinsetizacao.jpg` | `images/01.jpg` |
| `images/servicos/desratizacao.jpg` | `images/02.jpg` |
| `images/servicos/descupinizacao.jpg` | `images/03.jpg` |
| `images/servicos/manejo-pombos-morcegos.jpg` | `images/04.jpg` |
| `images/servicos/analise-agua.jpg` | `images/analiseagua.jpg` |
| `images/servicos/analise-efluentes.jpg` | `images/analiseefluentes.jpg` |
| `images/servicos/regularizacao-pocos.jpg` | `images/regularizacaopocos.jpg` |
| `images/icones/*.png` (8 ícones) | `images/icones/*.png` |
| `images/skyline.png`, `images/skyline-claro.png` | `images/bg2.png`, `images/bg.png` |
| `favicon.ico`, `images/favicon-32x32.png` | os mesmos |

Vídeos do YouTube: `U1qx56qhvrA` (institucional), `O_WTdvNdqM0` (caixa d'água) e `RV0iwpXCiX0` (sanitização).
Eles **tocam dentro do próprio site**, no quadro do vídeo: o visitante não é levado para o YouTube. Até o clique, o quadro mostra só a capa, o que deixa a página bem mais rápida (e funciona mesmo sem JavaScript).

Dentro do player continuam o logotipo do YouTube e as sugestões de vídeos do mesmo canal no fim, porque o player é do YouTube. Para tirar isso de vez, basta ter os arquivos MP4 dos 3 vídeos (o dono do canal baixa no YouTube Studio, em Conteúdo › ⋮ › Baixar): com eles, o quadro pode passar a usar o player do próprio navegador, sem nada do YouTube.

`images/servicos/laboratorio-analise-agua.jpg` é nova: foto ilustrativa **criada por inteligência artificial** (Morphix) para a seção de análise de água, porque o site atual só tinha fotos pequenas para ela.

As ilustrações de bactérias, vírus, ácaros e fungos da seção de sanitização foram desenhadas para o site (vetoriais, ficam dentro do `index.html`).

`images/og-manplus.jpg` também é nova: é a imagem que aparece quando alguém compartilha o link no WhatsApp ou nas redes. Ela foi montada com as fotos e a logo do site.

## Diferenças em relação ao site atual

- **Formulário:** no site atual ele envia para `php/contact.php`, com reCAPTCHA. No novo, ele confere os campos e abre o WhatsApp da Manplus (11 96257-0905) com a mensagem pronta (nome, telefone, e-mail, serviço e mensagem). Funciona em qualquer hospedagem, sem servidor.
- **WhatsApp:** os botões abrem a conversa direto, com "Olá, Manplus! Gostaria de um orçamento." já escrito. O site atual abria o catálogo (`wa.me/c/...`).
- **Google Tag Manager (`GTM-M36RJVLP`):** continua, mas só carrega no domínio manplus.com.br, então os testes não contam visitas. O site envia ao GTM os eventos `contato_whatsapp`, `contato_ligar`, `contato_email`, `formulario_enviado` e `video_play`. Para medir conversões, crie no GTM os acionadores com esses nomes de evento.
- **Google:** os dados da empresa (endereço, telefone, serviços) estão no formato que o Google lê (`LocalBusiness`). A nota "5 estrelas · 86 avaliações" do site atual ficou de fora, porque o Google não aceita avaliações publicadas pela própria empresa.

## Como publicar

Envie **o conteúdo desta pasta** (`index.html`, `favicon.ico` e as pastas `css`, `js` e `images`) para a pasta pública do domínio (`public_html` na Hostinger). Não é preciso banco de dados nem PHP.

Para ver no computador antes de publicar, rode na pasta do repositório:

```bash
python3 -m http.server 8080 --directory sites/manplus
```

e abra `http://localhost:8080`.
