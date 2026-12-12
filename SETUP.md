# SkillsOra: connecting Supabase to GitHub Pages

## 1. Create the project (5 min)
1. supabase.com > New project. Region: the closest to Pakistan (e.g. Mumbai or Singapore). Save the database password.
2. **SQL Editor > New query**, paste all of `supabase/schema.sql`, press **Run**. It should say "Success".

## 2. Allow your website to log people in
**Authentication > URL Configuration**
- **Site URL**: your GitHub Pages address, e.g. `https://yourname.github.io/skillsora/`
- **Redirect URLs**: add the same address (with `/` at the end). When you buy the domain, add `https://yourdomain.pk/` too and make it the Site URL.

**Authentication > Sign In / Providers > Email**: keep **Confirm email** ON (stops fake accounts).

**IMPORTANT before launch:** Supabase's built-in email sender only allows a few emails per hour, so signups will fail once a few people join. Set up a free custom SMTP (Resend, Brevo or Gmail app password) under **Authentication > SMTP Settings**.

## 3. Connect the front-end
Supabase **Project Settings > API**: copy the **Project URL** and the **anon / publishable key** into `config.js`.
(Never use the `service_role` / secret key in these files.)

## 4. Upload to GitHub
Replace the files in your repo with the new ones (`app.js`, `data.js`, `i18n.js`, `index.html`, `logo.png`, `logo-256.png`) and add `config.js`. Upload ALL of them together (the script tags carry `?v=3`; bump the number in `index.html` whenever you update a file, so browsers fetch the new version). `settings.js`, `style.css`, `bg.svg`, `favicon.png` are unchanged. The `supabase/` folder and this file are optional in the repo.

## 5. Admin screen
1. Run `supabase/admin.sql` in the SQL Editor (after `schema.sql`).
2. Sign up on your website with your own email first, then change `YOUR-EMAIL@example.com` on the last lines of `admin.sql` to that email and run just those lines. (Add more admins the same way.)
3. Log in. An **Admin** button appears in your dashboard menu, or go to `https://your-site/#/admin`.

What it does:
- **Verifications**: see each waiting seller's CNIC front and back (temporary private links), then Approve or Reject. The photos are deleted right after your decision.
- **Sellers**: search by name, email or phone; hide or show a seller; remove a verified badge.
- **Reviews**: hide or show any review (the rating recalculates).
- **Reports**: see reported profiles, dismiss, or hide the seller.

## 6. Forgot password
Works out of the box: Login page > "Forgot password?" > email link > "Choose a new password" page. Nothing to configure beyond step 2 (the Redirect URL) and a custom SMTP. The reset link must be opened in the **same browser** the request was made from.

## 7. Sellers deleting their own account
Run `supabase/delete_account.sql` once. Sellers then see an **Account** tab in their dashboard: she re-enters her password, ticks a confirmation, and her profile, services, photos and reviews are permanently deleted (her login too). She can only ever delete herself.

## Good to know
- Free plan projects pause after 1 week with no activity; upgrade before launch.
- Anyone can post reviews without login (as you chose). Protection built in: max 5 new reviews per seller per hour, no self-reviews, 500-character limit. If spam appears, add Cloudflare Turnstile.
- To add a new Lahore area or skill, add it to `data.js` / `i18n.js` AND to the checks at the top of the `sellers` table (ask me and I will write the SQL).
