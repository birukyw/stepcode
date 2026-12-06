# Launching StepCode

How to run StepCode Pro by hand, and what to check before telling people about the site.

## StepCode Pro (manual telebirr payments)

The first modules of Learn Python and Learn Java are free. Everything after them, the Speak tracks and the
track finals need Pro. Payment is manual for now: no payment gateway, no fees.

### 1. Turn the paywall on

Open `src/data/plans.js` and fill in:

```js
export const PRO = {
  enabled: true,
  priceBirr: 300,                 // your price
  period: 'semester',
  telebirrNumber: '09xx xxx xxx', // the number classmates send money to
  telebirrName: 'Your Name',      // the name telebirr shows for that number
  contact: '@yourhandle',         // where they send the receipt (Telegram handle, phone or email)
  contactUrl: 'https://t.me/yourhandle', // optional: makes the contact clickable
  freeModules: { python: 3, java: 3, further: 0, 'java-further': 0 },
};
```

The paywall only switches on when `enabled` is true **and** the price, number and contact are all filled in,
so a half-filled file keeps everything free instead of showing a broken page. Commit and push; Vercel
deploys it.

`freeModules` says how many modules at the start of each course are free (`further` is Speak Python,
`java-further` is Speak Java). Track finals always need Pro.

### 2. When someone pays

1. Check the telebirr SMS **on your own phone**: the amount, and the transaction number they sent you.
   Their screenshot or forwarded text is not proof that the money arrived.
2. Open Supabase → your project → **SQL Editor**, and run (with their email and your end date):

```sql
update auth.users
set raw_app_meta_data = raw_app_meta_data || '{"pro": true, "pro_until": "2027-07-31"}'::jsonb
where email = 'classmate@example.com';
```

3. Tell them to press **Check my access** on any locked page (or log out and back in).

`pro_until` is optional. Leave it out for a pass that never expires:
`'{"pro": true}'::jsonb`.

### Keeping track

See who has Pro:

```sql
select email, raw_app_meta_data->>'pro' as pro, raw_app_meta_data->>'pro_until' as until
from auth.users
where raw_app_meta_data ? 'pro'
order by email;
```

Take Pro away (refund, mistake):

```sql
update auth.users
set raw_app_meta_data = raw_app_meta_data - 'pro' - 'pro_until'
where email = 'classmate@example.com';
```

Keep your own list of payments too (a simple spreadsheet: date, name, email, amount, telebirr
transaction number, pass end date). It is your record if anyone asks.

### Why this is safe enough, and its limit

Pro lives in `app_metadata`, which only the Supabase dashboard and SQL can change. A learner cannot give
themselves Pro from the browser (unlike `user_metadata`, which any signed-in user can edit).

The limit: lesson text is shipped inside the website's JavaScript, so a determined programmer could still
dig it out without paying. For a class of beginners that is fine. If StepCode grows beyond people you know,
the next step is serving Pro lessons from the server only to Pro accounts.

### Later: a payment gateway

Once roughly 20 people have paid, an automatic gateway saves you time. Chapa is the usual choice in
Ethiopia (telebirr, CBE Birr and cards in one checkout). Check its current merchant requirements and fees
directly with Chapa before building on it.
