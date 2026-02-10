# IMG Models — Fashion Model Landing

Minimalist fashion landing for a model agency in IMG style. Model applications collected via form with Telegram delivery.

## Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Zod (validation)

## Installation

```bash
npm install
```

## Run

```bash
npm run dev
```

Site available at [http://localhost:3000](http://localhost:3000).

## Environment variables

Create `.env.local` in the project root:

```env
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=5257327001
```

### Getting TELEGRAM_BOT_TOKEN

1. Open [@BotFather](https://t.me/BotFather) in Telegram
2. Send `/newbot` and follow the instructions
3. Copy the issued token into `TELEGRAM_BOT_TOKEN`

### Getting TELEGRAM_CHAT_ID

1. Send any message to your bot
2. Open in browser: `https://api.telegram.org/bot<TOKEN>/getUpdates`
3. Find `"chat":{"id":...}` in the response — that's your Chat ID

Or use [@userinfobot](https://t.me/userinfobot) — it will show your ID.

## Deploy to Vercel

1. Push the project to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add Environment Variables in project settings:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Deployment will run automatically

## Data privacy

- Bot token is stored only in server environment variables
- Validation runs on the server
- Form is protected with honeypot and rate limiting
- See [Privacy Policy](/privacy) on the site

## Project structure

```
app/
  page.tsx          — main page + form
  privacy/page.tsx  — privacy policy
  api/lead/route.ts — form POST handler
lib/
  validation.ts     — Zod schema and normalization
  telegram.ts       — Telegram sending
  rate-limit.ts     — rate limiting
components/
  Hero.tsx          — hero section
  LeadForm.tsx      — application form
```
