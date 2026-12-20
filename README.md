# Portfólio de Leandro Silva

Página estática em português, sem instalação de pacotes ou compilação.

## Rodar localmente

Na pasta do projeto, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/. Use Ctrl+C para encerrar. As fontes e bibliotecas de animação vêm da internet.

## Editar

- Abra o início de `script.js` e altere `CONFIG`. Para adicionar um projeto, duplique um item de `projetos` e ajuste nome, endereço, descrição, tecnologias e arte. Salve a captura da página em `assets/projetos/` no formato WebP (1280 × 780 px). O campo `arte` corresponde ao nome do arquivo sem a extensão. Por exemplo, `frotas` usa `assets/projetos/frotas.webp`.
- Atualize também o título e as informações de compartilhamento no início de `index.html` se mudar de nome ou endereço.
- Em `style.css`, procure `:root` para trocar as cores principais. Em `script.js`, procure `sculpture()`. Em `surface()`, a curva `center` define o formato do metal líquido e `r` controla a espessura. As cores dos reflexos ficam em `fragmentShader`, nas variáveis `silver` e `blue`.
- Sem WebGL, o gradiente de `.hero-art:after` substitui o metal líquido. A opção de reduzir movimento do sistema desativa as animações.

## GitHub Pages

Envie as alterações para o repositório e integre a branch revisada à `main`. Em **Settings → Pages**, confira se **Deploy from a branch** usa `main` e `/ (root)`. Mantenha os arquivos juntos na raiz. Após a publicação, confira [o portfólio](https://leandrojs82.github.io/portfolio/) e os links em uma janela privada.
