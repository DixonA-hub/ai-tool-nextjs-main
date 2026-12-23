## Getting Started with Open AI API

### For Demo

For testing the demo you have to add the api-key.

- Got to /ai-examples
- Click on the **Set API Key** button

![Set Api Key](set-api-key.png)

And save it.

Once you are done testing you can remove the key from here:

![Remove Api Key](remove-api-key.png)

### For Developement

For developement you have to save the Api-Key on the .env file with the follwing name

```
OPENAI_API_KEY=YOUR_API_KEY
```

### How to change the model?

By default we are using the `gpt-3.5-turbo` model.
If you want to use other model you can do that too.

To change the model, open up the template in your code editor.
Then go to the route.ts file under **ai-examples** and add your prefered model

Note: You can find all the model from here: <https://platform.openai.com/docs/models/overview>

![Change model](change-model.png)

## Installation and Configuration

You must follow the documentation setp by step in this order to do a successful installation and configuration.

### Angela Dixon portfolio

The main page is Angela Dixon's developer portfolio. Its markup, animations and
styles live in `src/components/Home/Phosphor.tsx`; the other application routes
retain their existing layout. The videos, poster sheet, font and 3D model are
loaded from external URLs, so an internet connection is required to see the
complete experience. Set `NEXT_PUBLIC_PORTFOLIO_LINKEDIN` to a direct profile URL
and `NEXT_PUBLIC_PORTFOLIO_EMAIL` to enable a direct email link; otherwise the
page links to a LinkedIn search and to GitHub. The downloadable resume is
`public/angela-dixon-resume.txt`. The CRT zoom starts only when the visitor
clicks the monitor; Skip Intro bypasses it.

### Authentication configuration

In development, a blank `NEXTAUTH_URL` defaults to `http://localhost:3000`.
If you use another port, set `NEXTAUTH_URL=http://localhost:YOUR_PORT` and
restart Next.js. Set `NEXTAUTH_URL` to your public HTTPS origin in production
unless your host supplies `VERCEL_URL`. `NEXTAUTH_URL_INTERNAL` is optional;
when set, it must be a valid URL.

Set `NEXTAUTH_SECRET` to a private, persistent value in production. You can
generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
The existing `SECRET` variable is still supported as a fallback. In development,
if neither is set, a temporary secret is generated automatically; sessions may
not survive a server restart. Set `DATABASE_URL` to your PostgreSQL connection
string for account creation and credential sign-in.

### [AI Tool Installation and Config Docs](https://nextjstemplates.com/docs/templates#ai-tool)

---

### Deploying on PaaS

If you are using a GitHub repo then you can go with free-of-cost and easy-to-use options like [Vercel](https://vercel.com/), or [Netlify](https://netlify.com/) they offer decent-free tiers for Next.js hosting.

#### If you are using Prisma ORM (Comes with All Starter Templates)

Make sure to edit build command like this while you use Prisma as ORM while deploying to Vercel.

![prisma-vercel](https://nextjstemplates.com/docs/prisma-vercel.png)

### Update Logs

**December 2025:**

- Updated to Next.js v16
- Updated to Prisma v7

**March 2025:**

- Upgraded to TailwindCSS v4 and Next.js v15
- Removed unused packages and fixed installation issues
- Optimized font by importing from next/font/google
- Refactored docs page:
  - Rewrote sidebar and moved to layout file
  - Using tailwind-typography plugin for content styles
  - Fixed responsive issues
- Proper links for sharing blogs

**November 2024:**

- Added integrations enable disble features
- Integrated zod for Form validation
- Removed package-lock.json file

**February 2024:**

- Updated Stripe Integraion: Loading pricing data from pricingData file

**March 2024:**

- Upgraded to next 14
- Fixed auth issues
- Updated all the packages
- Update ts config & fix all the issues
- Update signin & signup page design
- Integrated Magic link signin &
- Forgot password
- Added loader on buttons
