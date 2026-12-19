FAVICON DA UNIQUE — como instalar no site (React + Vite / GitHub Pages)

1. Copie TODOS os arquivos desta pasta (menos este README) para a pasta public/ do projeto.
2. No index.html, dentro do <head>, troque a linha atual do ícone por estas:

    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

3. Faça commit/push na main: a pipeline publica sozinha e o "U" roxo aparece na aba do navegador.
   (Se a aba antiga continuar sem ícone, é cache: abra em janela anônima ou Ctrl+F5.)
