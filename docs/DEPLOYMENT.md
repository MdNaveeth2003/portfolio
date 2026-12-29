# From your laptop to a live website

## The tools

- **Node.js** runs the website on your laptop.
- **VS Code** is where you edit the files.
- **The terminal** is where you type commands. In VS Code, open it with Terminal, then New Terminal. Type every command in this guide there.
- **Git** records versions of your files. **GitHub** stores them online.
- **Vercel** takes the files from GitHub and puts the site on the internet.

## 1. Install what you need

1. Install the LTS version of Node.js from https://nodejs.org.
2. Install Git from https://git-scm.com if you don't have it.
3. Unzip the project somewhere simple, such as `C:\projects\portfolio`. Avoid OneDrive, which slows it down badly.
4. In VS Code, choose File, then Open Folder, and pick the folder that contains `package.json`.
5. Open the terminal and run:

```bash
npm install
```

This downloads the packages into a folder called `node_modules`. It takes a few minutes the first time.

If PowerShell says that running scripts is disabled, click the arrow beside the + in the terminal panel, choose Command Prompt, and try again.

## 2. Run it on your laptop

```bash
npm run dev
```

Open http://localhost:3000. Pink "To do" notes mark missing details. Only you see them. Press Ctrl+C in the terminal to stop.

## 3. Test it

```bash
npm run check
npm start
```

The first command checks everything and builds the site. The second runs it exactly as visitors will see it, without the pink notes. Try it on a narrow window too, and open a project page.

## 4. Create a GitHub repository

1. Sign in to GitHub and open https://github.com/new.
2. Name it `portfolio`.
3. Leave "Add a README", ".gitignore" and "license" unticked, because the project already has its files.
4. Click Create repository.

## 5. Upload the project

In the VS Code terminal, one line at a time:

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/MdNaveeth2003/portfolio.git
git push -u origin main
```

- `init` starts version tracking in this folder.
- `add` and `commit` save a snapshot.
- `remote add` tells Git where your GitHub repository is.
- `push` uploads it. A browser window may ask you to sign in to GitHub.

## 6. Connect GitHub to Vercel

1. Go to https://vercel.com and sign up with **Continue with GitHub**. The Hobby plan is free for personal sites.
2. Click Add New, then Project.
3. Find `portfolio` and click Import. If it is not listed, use the link there to give Vercel access to the repository.

## 7. Deploy

Leave every setting as it is, because Vercel recognises Next.js, and click Deploy. After a minute or two you get a public address ending in `.vercel.app`.

Open it, check it on your phone, then add the link to your LinkedIn profile and resume.

## 8. Environment variables

These are settings kept outside the code, such as secret keys. **The site works without any of them.**

- **On your laptop:** copy `.env.example`, name the copy `.env.local`, and fill it in. Git ignores that file, so keys never reach GitHub.
- **On Vercel:** open the project, then Settings, then Environment Variables. After adding one, go to Deployments, open the menu on the latest one and choose Redeploy. They only take effect on a new deployment.

### Contact form

The form stays off until it can really send email. Until then visitors see your email address with a copy button.

1. Sign up at https://resend.com **using mdnaveeth23@gmail.com**. Until you verify a domain, Resend only delivers to the address you signed up with.
2. Open API Keys and create one with "Sending access".
3. Add these on Vercel:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | the key, starting with `re_` |
| `CONTACT_TO_EMAIL` | `mdnaveeth23@gmail.com` |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` |

4. Redeploy, then send yourself a message through the live form. Check the spam folder too.

Once you own a domain, verify it in Resend and change `CONTACT_FROM_EMAIL` to something like `hello@yourdomain.com`.

**Spam protection:** a hidden field that only bots fill in, a minimum time to fill in the form, a check that the message came from your site, and a limit of three messages in ten minutes per visitor. The limit is kept in memory, so it slows bursts but is not absolute. If spam gets through, turn on bot protection in Vercel's Firewall settings.

### GitHub contribution calendar (optional)

Your repositories show without this. To add the calendar:

1. On GitHub, open Settings, Developer settings, Personal access tokens, Fine-grained tokens.
2. Create one with "Public repositories (read-only)" access and no extra permissions.
3. Add it on Vercel as `GITHUB_TOKEN` and redeploy.

The token is only used on the server and is never sent to visitors. It expires, and the calendar disappears until you add a new one.

## 9. Connect a custom domain

1. Buy a domain from Vercel, Cloudflare, Namecheap or another registrar.
2. On Vercel, open the project, then Settings, then Domains, and add it.
3. If you bought it elsewhere, Vercel shows one or two DNS records. Copy them exactly into the DNS settings at your registrar.
4. Wait for Vercel to mark the domain as valid. This often takes minutes, but can take up to 48 hours. HTTPS is set up for you.
5. Add the environment variable `NEXT_PUBLIC_SITE_URL` with your address, such as `https://yourdomain.com`, and redeploy. Search engines and link previews then use it.

## 10. Updating the site

1. Edit the files ([ADDING-CONTENT.md](ADDING-CONTENT.md) shows how).
2. Run `npm run check`.
3. Upload:

```bash
git add .
git commit -m "Add sales forecasting project"
git push
```

### How automatic deployment works

GitHub tells Vercel about every push. Vercel downloads the new version, builds it, and switches your public address to it if the build succeeds. If the build fails, the old version stays online and Vercel emails you.

Pushing to a branch other than `main` creates a private preview address, so you can look at a change before it goes live. To undo a bad release, open Deployments on Vercel, find the last good one and choose Instant Rollback.
