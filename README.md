# ToolNest — Free Online Tools

65+ free browser-based tools for everyone. No sign-up, no downloads.

## Tools Included
- **Calculators**: Age, Loan/EMI, BMI, Percentage, GPA, Tip, Compound Interest
- **Text & AI**: Word Counter, Character Counter, Case Converter, AI Humanizer (Groq), Grammar Checker (LanguageTool), Lorem Ipsum, Readability Score, Text Diff, Remove Duplicates
- **Developer**: JSON Formatter, Base64, URL Encoder, UUID Generator, Regex Tester, JWT Decoder, HTML Entity Encoder, Markdown Preview
- **Converters**: Currency (live rates), Unit, HEX to RGB, Binary, Timezone, PX to REM
- **Security**: What Is My IP, Password Generator, Password Strength, Hash Generator
- **Social Media**: QR Code Generator, YouTube Thumbnail Downloader, Hashtag Counter, Twitter Counter
- **Productivity**: Pomodoro Timer, Countdown Timer, Stopwatch, Random Name Picker

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Syne, DM Sans, DM Mono (Google Fonts)
- **APIs**: Groq (AI Humanizer), LanguageTool (Grammar), ExchangeRate-API (Currency), ipapi.co (IP)

## Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Edit .env.local and add your GROQ_API_KEY

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | Yes (for AI Humanizer) | Get free at console.groq.com |

## Deploy to Vercel

1. Push to GitHub
2. Import repo at vercel.com
3. Add `GROQ_API_KEY` in Vercel Environment Variables settings
4. Deploy

## Before Applying for AdSense

- [ ] Buy a custom `.com` domain (~$10/year)
- [ ] Connect domain in Vercel settings
- [ ] Update `sitemap.ts` with your real domain
- [ ] Update contact email in `src/app/contact/page.tsx`
- [ ] Submit sitemap to Google Search Console
- [ ] Wait 3-4 weeks for organic traffic to build
- [ ] Apply for AdSense

## License
MIT
