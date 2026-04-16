# Como publicar este projeto

## Opcao 1: subir no GitHub e conectar na Netlify

1. Crie um repositorio novo no GitHub.
2. Envie o conteudo desta pasta `ALVES_NETLIFY_READY` para esse repositorio.
3. Na Netlify, clique em `Add new site` e conecte o repositorio.
4. Se ela pedir o diretório base, use esta propria pasta como projeto.
5. Confirme que o arquivo `netlify.toml` foi detectado.
6. Cadastre as variaveis:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` = `gpt-4o-mini`
   - `WHATSAPP_PHONE` = `5511998274209`
7. Rode o deploy.

## Opcao 2: deploy manual na Netlify

1. Abra a Netlify.
2. Escolha a opcao de upload manual de site.
3. Envie um zip com o conteudo desta pasta.
4. Se necessario, depois conecte o repositorio GitHub.

## Testes depois do deploy

Abra:

- `/`
- `/simulador.html`
- `/api/chat`

Se `/api/chat` responder `Method not allowed`, a funcao foi publicada corretamente.
