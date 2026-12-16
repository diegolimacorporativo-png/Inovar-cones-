# Site da Inovar Comex

Site estático (HTML, CSS e JavaScript puros, sem framework e sem etapa de build), pronto para a Vercel.

## Estrutura

```
inovar-comex/
├── index.html                    Página principal (todo o conteúdo já em HTML para o Google)
├── politica-de-privacidade.html  Política de privacidade (LGPD)
├── 404.html                      Página de erro
├── robots.txt / sitemap.xml      Para os buscadores
├── site.webmanifest              Ícone e cores ao salvar o site no celular
├── favicon.svg / favicon-32.png / apple-touch-icon.png
├── vercel.json                   URLs limpas, cache, segurança e redirecionamento das páginas antigas
└── assets/
    ├── css/   Um arquivo por seção (base, abertura, filme, numeros, empresa, modais,
    │          desembaraco, linha-do-tempo, consultoria, cotacao, faq, contato-rodape)
    ├── js/
    │   ├── config.js               ← WhatsApp e e-mail que recebem as cotações
    │   ├── abertura.js             Guindaste + caminhão e cards de serviços na rolagem
    │   ├── filme.js                Filme na rolagem (navio, porto, avião, caminhão)
    │   ├── secoes.js               Vídeos sob demanda, contador, modais, linha do tempo, FAQ
    │   ├── cotacao.js              Cotação em 3 etapas
    │   └── restaura-formulario.js  Só age dentro do Claude; no site real não faz nada
    ├── video/ Vídeos otimizados (os de rolagem têm quadro-chave a cada 6 quadros)
    └── img/   Capas dos vídeos, foto da consultoria, imagem de compartilhamento (og.jpg) e ícones
```

## Antes de colocar no ar

1. **WhatsApp:** em `assets/js/config.js`, preencha `whats` com o número (ex.: `5511999999999`). Sem ele, a cotação sai por e-mail.
2. **Logo:** troque o logo provisório (SVG no topo do `index.html`, `favicon.svg` e `assets/img/logo.png`) pelo oficial.
3. **Domínio:** o SEO usa `https://inovar-comex.com.br/`. Se o domínio for outro, troque em `index.html`, `sitemap.xml`, `robots.txt` e nas páginas extras.

## Publicar na Vercel

Suba a pasta num repositório do GitHub e importe na Vercel (Framework: *Other*, sem comando de build).
Depois, no Google Search Console, adicione o domínio e envie `https://inovar-comex.com.br/sitemap.xml`.

## SEO incluído

- Título, descrição, canonical, hreflang pt-BR, robots com prévia grande de imagem
- Open Graph e Twitter Card com imagem 1200×630 (WhatsApp, LinkedIn, Facebook)
- Dados estruturados schema.org: empresa local (ProfessionalService), 5 serviços, site, página e FAQ
- H1 com a palavra-chave principal, textos de serviços e perguntas frequentes em HTML estático
- Sitemap com imagens, robots.txt, favicon, manifest, 404 e política de privacidade
- Redirecionamento 301 de todas as URLs do site antigo (/a-empresa, /servicos/…, /cotacao-online, /contato)
- Cache longo para vídeos e imagens, cabeçalhos de segurança e carregamento de vídeos só quando aparecem
