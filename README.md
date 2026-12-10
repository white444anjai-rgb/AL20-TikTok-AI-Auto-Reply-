# AL20 TikTok AI Auto Reply

Prototype website for an AI-assisted TikTok comment workflow.

## What works in this starter
- Responsive AL20 dashboard.
- Server health/configuration check.
- AI comment-reply text generation through OpenAI (server-side).
- Activity log for the current browser session.
- Supabase starter schema for multi-account records.
- TikTok write endpoints fail closed: no real comments are posted.

## Important TikTok API distinction
A TikTok Developer app with Login Kit / Display API does not automatically grant permission to read or reply to comments. Comment-management capabilities are documented under TikTok API for Business and require the applicable product, scopes, account authorization, and approval. Verify your exact app products and permissions in the TikTok Developer/Business portal before implementing OAuth or live reply.

This starter deliberately does not scrape TikTok, automate browser sessions, collect TikTok passwords, or send comments through undocumented endpoints. The Personal and Business account cards are separate, but live support depends on permissions actually granted to each account.

## Deploy to Vercel
1. Extract this ZIP.
2. Upload the folder to a private Git repository, then import that repository in Vercel.
3. In Vercel > Project > Settings > Environment Variables, add:
   - `OPENAI_API_KEY` (optional for dashboard, required for AI generation)
   - `OPENAI_MODEL` (optional; default `gpt-4o-mini`)
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (only when database is configured)
   - TikTok credentials only after confirming the approved TikTok product and scopes.
4. Redeploy after changing environment variables.
5. Open `/api/health` to verify the server.

## Local development
- Install Node.js LTS.
- Run `npm install`.
- Copy `.env.example` to `.env` and fill only the values you own.
- Run `npx vercel dev`.

## Security
- Never commit `.env`.
- Never put service-role keys, client secrets, or access tokens in `public/`.
- Use OAuth state validation, encrypted token storage, token refresh/revocation, owner-scoped database policies, rate limits, webhook signature verification, and duplicate-event protection before live use.
- Keep `TIKTOK_LIVE_ENABLED=false` until the complete integration has been tested and approved.

## Current status
The project is a deployable prototype, not a live TikTok bot. Real comment reading/reply and cross-video mention support are not implemented until the exact approved API product and scopes are confirmed.
