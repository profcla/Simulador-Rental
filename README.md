# Alves Advocacia - pacote pronto para Netlify

Esta pasta ja esta pronta para subir na Netlify com frontend e IA no mesmo projeto.

## Arquivos principais

- `index.html`
- `landing.html`
- `simulador.html`
- `admin.html`
- `netlify.toml`
- `netlify/functions/chat.mjs`

## Variaveis de ambiente

Cadastre na Netlify:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` = `gpt-4o-mini`
- `WHATSAPP_PHONE` = `5511998274209`
- `ALLOWED_ORIGIN` = opcional

## Teste depois do deploy

Abra:

- `/`
- `/simulador.html`
- `/api/chat`

Se `/api/chat` responder `Method not allowed`, a funcao foi publicada corretamente.
