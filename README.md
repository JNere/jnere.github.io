# Portfólio de Jáydston Macêdo

Use Node 24 e npm ci, depois npm run dev. Para gerar dist use npm run build.

A apresentação fica em src/apresentacao.md. O layout e conteúdo das demais seções estão em src/pages/index.astro. O brilho é controlado em src/style.css, na opacidade do SVG.

Defina PUBLIC_CONTACT_EMAIL no .env antes do build para ativar o formulário via cliente de e-mail. Use somente um endereço público.

## Movimento

src/motion.ts usa GSAP, ScrollTrigger e Lenis. O toque mantém a rolagem nativa. O botão de pausa salva a preferência no navegador quando possível. A preferência do sistema por menos movimento prevalece. O conteúdo permanece visível se o JavaScript estiver desligado.

O catálogo está em src/pages/index.astro. Os filtros usam os dados de cada projeto. A paleta e a tipografia ficam em src/style.css.
As páginas autorais estão em src/pages/projetos. Edite os arquivos Markdown e confira os exemplos antes da publicação.
