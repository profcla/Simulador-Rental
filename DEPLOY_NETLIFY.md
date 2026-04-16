# Deploy gratuito sem Vercel

## Recomendacao

Sem usar Vercel, a melhor opcao para este projeto e a Netlify.

Motivo:

- hospeda o site estatico;
- executa funcao serverless;
- permite guardar a `OPENAI_API_KEY` no servidor;
- usa o mesmo endpoint `/api/chat` que o frontend ja espera.

## O que ja esta pronto

Este projeto agora inclui:

- `netlify/functions/chat.mjs`
- `netlify.toml`

## Variaveis de ambiente na Netlify

Cadastre estas variaveis no painel do site:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` = `gpt-4o-mini`
- `WHATSAPP_PHONE` = `5511998274209`
- `ALLOWED_ORIGIN` = opcional

## Como publicar

1. Suba a pasta `ALVES_ADVOCACIA_SITE` para um repositorio no GitHub.
2. Na Netlify, escolha `Add new site` e conecte o repositorio.
3. Se a Netlify perguntar o diretório base, use a pasta do projeto.
4. O publish directory deve ser `.` dentro dessa pasta.
5. Salve as variaveis de ambiente.
6. Rode um novo deploy.

## Como testar

Abra:

- `/`
- `/simulador.html`
- `/api/chat`

Resultado esperado em `/api/chat`:

- `Method not allowed` = funcao publicada corretamente
- erro de `OPENAI_API_KEY` = falta configurar a chave
- `404` = a funcao nao foi publicada ou o diretório base esta errado

## GitHub Pages

GitHub Pages sozinho continua sem servir para a IA porque ele e apenas hospedagem estatica.
Se quiser manter Pages, use Pages no frontend e Netlify apenas na API.
