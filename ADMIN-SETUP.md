# Running the site and owner admin

## On your computer
1. `pnpm install`
2. `pnpm dev`
3. Open http://localhost:3000/<ADMIN_PATH> (the value is in `.env.local`).
4. The first visit asks you to create the owner account, then shows a recovery code once. Write it down.

## Going live
Add `DATABASE_URL` and `ADMIN_PATH` to the host's environment variables, then redeploy.
Create the owner account straight away: whoever opens the admin address first creates it.

## Changing the database password
Reset it in Neon, then update `DATABASE_URL` in `.env.local` and on the host, and restart or redeploy.

## Good to know
- No payment is taken online. Orders arrive as "Awaiting payment".
- Marking an order Paid lowers stock; Cancelled returns it.
- No emails are sent. Check Notifications in the admin.
- Images are stored in the database, so keep an eye on Neon's free storage limit.
- Menu links to the original categories are fixed in `data/site.ts`.
