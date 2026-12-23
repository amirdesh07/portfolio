# Portfolio admin

## One-time setup

1. Open the Supabase project where your account appears under Authentication > Users. Verify the UID matches the one in supabase/stats.sql. Disable new signups if this project is only for the portfolio.
2. In the Supabase SQL Editor paste the contents of supabase/stats.sql. Your UID is already included. Run once for a new setup. If the table and policies already exist, run only the create or replace function block through the closing $$; to update the UID. This creates one public row with zero counts. Only the selected account can update it through the API.
3. Copy the project URL and publishable key from the Supabase Connect dialog. Add the two variables below to your hosting project's environment before building. For local testing, also put them in .env.local and restart npm run dev. Never use a secret or service_role key here.

       NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
       NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...

4. Deploy this version once. Visit /admin on your site, sign in and enter all four totals. Choose Publish changes. Open the homepage in a private window and verify all four values. Sign out and check that /admin asks for credentials again.

## Routine edits

Return to /admin whenever totals change. Refreshing the admin page requires signing in again. Each publish replaces all four totals. Reload the homepage to see the saved values. Individual project cards remain in src/components/Projects.tsx.

Without configuration the homepage displays zeroes. If configured but the database read fails, the counters are hidden. Check the URL, publishable key and SQL setup if this happens.
