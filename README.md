# Site da Unique — React + Vite

Site institucional e portfólio da **Unique** (@unique_inove): sistemas e sites
para clínicas, academias e barbearias, com mini-demonstrações testáveis na
própria página. É a mesma primeira versão publicada do site — mesmos textos,
mesma ordem, mesmo visual e mesmas interações — reconstruída em React.

O código é todo em **React + JavaScript**, separado em componentes, indentado
com 2 espaços e comentado em português. O layout é feito **só com Flexbox**
(sem CSS Grid), com comentários no CSS explicando cada uso.

## Como rodar no seu computador

Pré-requisito: [Node.js](https://nodejs.org) instalado.

```bash
# 1. Instala as dependências (só na primeira vez)
npm install

# 2. Sobe o servidor de desenvolvimento (recarrega sozinho ao salvar)
npm run dev
```

Depois é só abrir o endereço que aparecer no terminal
(normalmente `http://localhost:5173`).

## Como gerar a versão final (build)

```bash
npm run build
```

Isso cria a pasta `dist/` com o site pronto para publicar
(HTML, CSS e JS otimizados).

## Como publicar

### Netlify (grátis, recomendado para começar)

1. Rode `npm run build`.
2. Entre em [netlify.com](https://www.netlify.com) e arraste a pasta `dist/`
   para a área de deploy — o site já fica no ar.
3. Para usar um domínio próprio (ex.: `unique.vitalis.site`), adicione o
   domínio em **Domain management** no Netlify e crie o registro CNAME
   `unique` no painel de DNS do domínio (Hostinger).

### Hostinger (com hospedagem ativa)

1. Rode `npm run build`.
2. Envie **o conteúdo** da pasta `dist/` para a pasta do domínio ou
   subdomínio no Gerenciador de Arquivos do hPanel.
3. O `index.html` da raiz da `dist/` é a página inicial.

## Estrutura do projeto

```
site-unique-react/
├── index.html              # Página base onde o React é montado
├── package.json            # Dependências e comandos (dev/build)
├── vite.config.js          # Configuração do Vite
├── public/
│   └── logo-unique.png     # Logo real da Unique (ícone da aba)
└── src/
    ├── main.jsx            # Ponto de entrada da aplicação
    ├── App.jsx             # Monta a página juntando as seções
    ├── index.css           # Estilos globais (só Flexbox, comentado)
    ├── assets/
    │   └── logo-unique.png # Logo real usada no cabeçalho e rodapé
    ├── data/               # Conteúdo separado do visual
    │   ├── contato.js      # WhatsApp, Instagram e links
    │   ├── servicos.js     # Lista de serviços
    │   ├── cases.js        # Cases do portfólio e segmentos
    │   └── faq.js          # Perguntas frequentes
    └── components/         # Uma seção por componente
        ├── Header.jsx
        ├── Hero.jsx
        ├── Servicos.jsx
        ├── Portfolio.jsx   # Filtro + 5 mini-demonstrações testáveis
        ├── ComoFunciona.jsx
        ├── Sobre.jsx
        ├── Faq.jsx
        ├── CtaFinal.jsx    # Faixa final de chamada
        ├── Footer.jsx
        └── BotaoFlutuante.jsx
```

## Identidade visual

- Branco predominante, roxo (`#723cd0`) apenas como acento.
- Logo real da Unique, sem redesenho.
- Sem preços no site e sem depoimentos inventados: o valor é conversado
  depois que a empresa vê a demonstração personalizada.
