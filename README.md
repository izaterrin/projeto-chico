# Um lar para o Chico

Site da campanha de adoção do Chico, um gato preto em São José do Rio Preto (SP).
Endereço oficial: <https://www.adotarchico.com.br/> (usado na tag `canonical` e no link de compartilhamento do WhatsApp em `index.html`).
Ele é FeLV positivo, está curado da esporotricose e perdeu uma pata traseira.

O site é estático: HTML, CSS e um pequeno script para o menu do celular, sem dependências
e sem etapa de build.

## Estrutura de pastas

```text
.
├── index.html              Página principal
├── fotos.html              Galeria de fotos do Chico
├── README.md
├── scripts/
│   └── checar-css.sh       Confere a versão do CSS nas duas páginas antes de publicar
├── originais/              Arquivos-fonte que NÃO são publicados (ex.: foto original)
└── assets/
    ├── css/
    │   └── style.css       Todos os estilos das duas páginas
    ├── js/
    │   └── menu.js         Abre e fecha o menu suspenso do celular
    └── img/
        ├── chico/          Imagens do Chico (384, 768 e 1024 px)
        ├── organizadora/   Foto da organizadora (360, 480 e 720 px, recorte 4:5, sem metadados)
        └── icones/         Favicon (SVG e PNG) e instagram-button.png (ainda não usado no site)
```

## Como visualizar e publicar

Abra o `index.html` direto no navegador.

Antes de publicar, rode `sh scripts/checar-css.sh` (no Git Bash, no Windows) para conferir se as
duas páginas usam a mesma versão do CSS.

Para publicar, envie apenas `index.html`, `fotos.html` e a pasta `assets/` para qualquer
hospedagem estática (GitHub Pages, Netlify, Vercel etc.), mantendo a estrutura de pastas.
Não envie `originais/`, `scripts/` nem o `README.md`: a pasta `originais/` guarda a foto
original, que a página não usa.

Ao gerar novas imagens para `assets/`, exporte sem metadados (EXIF/XMP), que podem conter
localização e dados do aparelho, e confira se a orientação continua correta.

## Páginas e seções

**Página principal (`index.html`)**

1. **Cabeçalho:** marca "Chico." e menu com Chico, Fotos, Organizadora, Dúvidas e Como adotar.
   No celular, os links ficam em um menu suspenso aberto por um ícone de três linhas.
2. **Hero** (`.hero`): título, apresentação, imagem e link para a galeria.
3. **A história do Chico** (`#historia`): situação e condição de saúde.
4. **Ajuda** (`#ajuda`): convite para compartilhar e botões de doação e redes sociais.
5. **Adoção** (`#adocao`): critérios do lar ideal e link para o formulário de interesse.
6. **Perguntas frequentes** (`#duvidas`): acordeões nativos com `<details>`/`<summary>`.
7. **Organizadora** (`#organizadora`): apresentação da responsável pela campanha.
8. **Rodapé:** identificação da campanha, Instagram do Chico e "Voltar ao topo".

**Galeria (`fotos.html`)**

Grade de fotos que se ajusta à largura da tela. Cada imagem abre em tamanho maior ao ser clicada.

## Identidade visual

As cores ficam definidas como variáveis no início de `assets/css/style.css`:

| Variável | Cor | Uso |
|---|---|---|
| `--marfim` | `#fffcf8` | Fundo da página e texto sobre fundo escuro |
| `--areia` | `#faecda` | Fundo das seções História e Dúvidas |
| `--mel` | `#edc29d` | Linhas e hover dos botões |
| `--salvia` | `#879177` | Detalhes verdes (linhas, marcadores) |
| `--salvia-escura` | `#5f6a50` | Fundo dos botões (contraste 5,6:1 com o texto marfim) |
| `--cacau` | `#312820` | Texto, blocos escuros e menu suspenso |

Fontes (Google Fonts): **Lora** nos títulos e **DM Sans** no texto.

## Como editar

- **Trocar uma cor no site inteiro:** altere a variável em `:root` no `assets/css/style.css`.
- **Adicionar uma foto à galeria:** coloque o arquivo em `assets/img/chico/` e copie o modelo
  comentado dentro da lista `.gallery` em `fotos.html`.
- **Alterar o menu:** ele se repete nas duas páginas, então edite o `<nav>` em `index.html` e em `fotos.html`.
- **Adicionar uma pergunta frequente:** copie um bloco `<details>…</details>` dentro de `#duvidas`.
- **Adicionar um critério de adoção:** inclua um novo `<li>` em `.criteria`. A numeração (01, 02…) é automática.
  Do 10º item em diante, ajuste o `content` de `.criteria li::before`, senão aparece "010".
- **Depois de mudar o CSS:** aumente o número de `style.css?v=` no `index.html` **e** no `fotos.html`
  (sempre para o mesmo valor), para que quem já visitou o site não veja a versão antiga guardada em cache.
  O `scripts/checar-css.sh` acusa se as duas páginas divergirem ou se o CSS mudou sem a versão mudar.
- **Mudar a mensagem do WhatsApp:** o texto fica codificado no `href` do botão em `#ajuda`; o comentário
  acima da seção explica como gerar a nova codificação.

## Pendências

- [ ] **Fotos reais:** adicionar as fotos do Chico à galeria e remover o cartão "Mais fotos em breve!".
- [ ] **Imagem principal:** ao trocar a ilustração, gere os tamanhos de 384, 768 e 1024 px em `.webp`
      com os mesmos nomes e atualize o `alt` nas duas páginas. Se a proporção não for quadrada,
      ajuste também `width`/`height` no `<img>`.

## Acessibilidade

- Link "Ir para o conteúdo", que aparece ao apertar Tab, para quem navega por teclado.
- Contorno de foco visível em links, botões e perguntas, claro sobre os blocos de fundo escuro.
- Texto dos botões com contraste de pelo menos 4,5:1 (WCAG AA).
- Menu do celular com estado aberto/fechado anunciado a leitores de tela e fechamento com Esc.
- Se o JavaScript não carregar, os links do menu continuam visíveis.
- Áreas de toque de pelo menos 44–48 px no celular.
- Textos alternativos nas imagens e ícones decorativos escondidos dos leitores de tela.
- A rolagem suave é desligada para quem ativou "reduzir movimento" no sistema.
