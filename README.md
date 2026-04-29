# Currículo / Portfólio — Igor Mamus dos Santos

Portfólio pessoal desenvolvido em React, com design editorial técnico, suporte bilíngue (PT/EN) e geração de currículo em PDF.

🔗 **Live:** [curriculoigormamus.netlify.app](https://curriculoigormamus.netlify.app/)

---

## Stack

- **React 18** (Create React App)
- **framer-motion** — animações e micro-interações
- **react-slick** — carrossel de certificados
- **react-i18next** — internacionalização PT / EN com detecção automática
- **jsPDF** — geração de currículo em PDF no cliente
- **CSS puro** com design tokens via CSS variables (tema claro/escuro)

## Design

Estética **editorial / técnica** — paleta quente (creme + terracota), tipografia com personalidade e micro-interações sutis.

- **Fraunces** (serif variável) — títulos
- **Inter** — corpo de texto
- **JetBrains Mono** — detalhes técnicos e metadados

O tema claro/escuro é persistido em `localStorage` e respeita a preferência do sistema na primeira visita.

## Rodando localmente

```bash
npm install
npm start
```

Acesse `http://localhost:3000`.

## Build de produção

```bash
npm run build
```

O build otimizado fica em `build/` pronto para publicar (Netlify, Vercel, GitHub Pages, etc.).

## Estrutura

```
src/
├── App.js                 # orquestra tudo, tema + idioma
├── App.css                # design system completo
├── index.css              # reset + CSS variables
├── i18n.js                # traduções PT / EN
├── assets/                # foto + certificados
└── components/
    ├── NavBar.js          # nav fixa com toggle de tema/idioma
    ├── Hero.js            # apresentação grande com animações
    ├── SocialLinks.js     # grid horizontal com hover animado
    ├── Experiencia.js     # timeline + formação acadêmica
    ├── Habilidades.js     # chips agrupados por categoria
    ├── CarouselCert.js    # carrossel + modal ao clicar
    ├── ExportarPDF.js     # geração de CV em PDF (PT ou EN)
    └── Footer.js
```

## Geração de PDF

O botão **"Baixar CV"** (tanto na navbar quanto no hero) gera um PDF de **1 página** baseado no idioma ativo do site:

- Site em **PT** → gera `Curriculo_Igor_Mamus_dos_Santos.pdf` (versão em português)
- Site em **EN** → gera `Resume_Igor_Mamus_dos_Santos.pdf` (versão em inglês)

O conteúdo do PDF não é renderizado a partir da DOM — é definido em `ExportarPDF.js` no objeto `CONTENT`, garantindo um layout profissional limpo e consistente. Para atualizar o CV, basta editar esse arquivo.

## Acessibilidade

- Navegação por teclado em toda a interface
- `aria-label` em botões sem texto
- Foco visível nos elementos interativos
- Tema que respeita `prefers-color-scheme`
- Botão de modal fecha com `Escape`
