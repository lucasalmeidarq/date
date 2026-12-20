# ROUTE TO ROMANCE

## Publicar (5 passos)
1. **Repositório**: crie um repo público no GitHub (ex: `route-to-romance`).
2. **Arquivos**: suba todo o conteúdo desta pasta (incluindo `.github`) na branch `main`.
3. **Google Cloud**: crie um projeto, ative **Maps JavaScript API**, **Places API (New)** e **Routes API**, ative o faturamento (há cota gratuita) e crie uma chave de API.
   - Restrição de aplicativo: *Sites (HTTP referrer)* → `https://SEU_USUARIO.github.io/*`
   - Restrição de API: só as 3 acima.
   - ⚠️ Variáveis `VITE_` vão para o código público do navegador; a proteção real é a restrição da chave.
4. **Secrets**: repo → Settings → Secrets and variables → Actions → New secret:
   `VITE_GOOGLE_MAPS_API_KEY` (obrigatório) e `VITE_WHATSAPP_NUMBER` (opcional, ex `5511999999999`).
5. **Pages**: Settings → Pages → Source: **GitHub Actions**. Faça um push (ou rode o workflow) e o link aparece em Actions.

## Fotos
Coloque `public/eu.jpg` e `public/ele.jpg` (quadradas, ~600px). Sem elas, aparece um placeholder.

## Local
`cp .env.example .env` → preencha → `npm install && npm run dev` (adicione `http://localhost:5173/*` aos referrers).

## Pontos de origem (aproximados, sem endereço residencial)
Edite em `src/lib/config.ts`.
