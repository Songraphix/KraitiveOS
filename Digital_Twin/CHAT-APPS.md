# Connect your twin to WhatsApp (Meta Cloud API) and Telegram

This replaces Twilio. Your twin talks to WhatsApp through Meta's own API, and to Telegram through a bot. The code is already in `my-twin/webhook.py`, so this guide is all setup.

Your bot server on Render (`my-twin-bot`, set up in GUIDE.md Step 6) has three doors. You can use any of them, or all three at once:

| Door | Address on your server | What it needs |
|---|---|---|
| WhatsApp through Meta | `/whatsapp` | A Meta developer app (Steps 1 to 8) |
| Telegram | `/telegram` | A bot from @BotFather (Steps 9 to 12) |
| WhatsApp through Twilio | `/webhook` | The course's way, in GUIDE.md's paid route section. Not reliable on Render's free plan, because Twilio gives up before a sleeping server wakes |

All three share the same brain, notes, guardrails and memory.

## Before you start

1. Do Steps 1 to 6 of `GUIDE.md`, so your bot server is running on Render.
2. Copy its address from the top of the Render page, for example `https://my-twin-bot.onrender.com`. Below, this is called **YOUR-SERVER-URL**.
3. You'll need two random secret words. Make each one with this command, and run it twice:

   ```bash
   python3 -c "import secrets; print(secrets.token_urlsafe(24))"
   ```

**Where secrets go:** in Render, open `my-twin-bot` → **Environment**, edit or add the value, then **Save changes**. Render restarts the service with it. Never paste a token or secret into a chat, including this one.

---

# Part A: WhatsApp through Meta's Cloud API

## Step 1. Get a Meta developer account

1. Go to developers.facebook.com and log in with your Facebook account.
2. Click **Get started** and follow the prompts to register as a developer. It asks you to verify your phone number and email.

## Step 2. Create the app

1. On developers.facebook.com, open **My Apps** → **Create app**.
2. App name: for example `KraitiveSon Twin`. Add your contact email.
3. Use case: choose the WhatsApp one (it's called something like **Connect with customers through WhatsApp**).
4. Business portfolio: pick yours, or create one named KraitiveSon.
5. Click **Create app**.

Meta automatically gives you a **test business phone number** and a test WhatsApp Business Account. You can use them for free.

Meta changes these screens often. If a name is different, look for the WhatsApp option. The flow stays the same.

## Step 3. Send yourself a test message from the dashboard

1. In your app, open **WhatsApp** → **API Setup** (in some dashboards: **Use cases → Customize → API Setup**).
2. Click **Generate access token**. This is a **temporary** token that dies in under 24 hours. That's fine for testing; you'll replace it in Step 7.
3. **From**: the test number.
4. **To**: click **Manage phone number list** and add your own WhatsApp number (with +233). Meta sends a code to confirm it. You can add up to 5 numbers in test mode.
5. Click **Send message**. You should get a "hello world" message on WhatsApp from the test number.
6. On the same page, copy the **Phone number ID**. It's a long number. It is not the phone number itself.

## Step 4. Add the secrets to Render

In Render, open `my-twin-bot` → **Environment** and fill in:

| Name | Value |
|---|---|
| `WHATSAPP_TOKEN` | The access token from Step 3 |
| `WHATSAPP_PHONE_NUMBER_ID` | The Phone number ID from Step 3 |
| `WHATSAPP_VERIFY_TOKEN` | Your first random word |
| `META_APP_SECRET` | In your Meta app: **App settings → Basic → App secret → Show** |

`META_APP_SECRET` lets the twin check that every message really comes from Meta, so nobody can post fake messages to it.

Render restarts. Open **YOUR-SERVER-URL**. The page should say `Meta WhatsApp: /whatsapp`.

## Step 5. Connect the webhook

1. In your Meta app, open **WhatsApp** → **Configuration**.
2. **Callback URL**: `YOUR-SERVER-URL/whatsapp`, for example `https://my-twin-bot.onrender.com/whatsapp`
3. **Verify token**: your first random word, the same as `WHATSAPP_VERIFY_TOKEN`.
4. Click **Verify and save**. Meta calls your server once to check the word. If it fails, see Troubleshooting below.
5. Under **Webhook fields**, click **Manage** and **Subscribe** to `messages`.

## Step 6. Chat with your twin

1. From your phone (a number you added in Step 3), send any message to the test number. For example: "Where are you from?"
2. Your twin answers in a few seconds.
3. Send `reset` to start a fresh conversation.

If nothing comes back, open the **Logs** of `my-twin-bot` in Render. Failed sends are printed there with the reason.

## Step 7. Make the token permanent

The token from Step 3 dies within a day. Replace it with one that doesn't expire:

1. Go to business.facebook.com → **Settings** → **Users** → **System users** → **Add**.
2. Name it `twin-bot`, role **Admin**, and create it.
3. Click **Assign assets**. Select your app and give it full control. Do the same for your WhatsApp account.
4. Click **Generate token**:
   - App: your twin app.
   - Expiry: **Never**.
   - Permissions: `whatsapp_business_messaging` and `whatsapp_business_management`.
5. Copy the token now, because Meta shows it only once. In Render, replace the `WHATSAPP_TOKEN` value with it.

## Step 8. Open it to everyone (when you're ready)

In test mode, only the 5 numbers you added can chat with the twin. To make it public:

1. **Get a real number.** In **WhatsApp → API Setup**, click **Add phone number**. Use a SIM that is **not** on WhatsApp or WhatsApp Business. Meta won't take a number that's in use there, so use a spare line or delete that WhatsApp account first.
2. Set the display name (for example KraitiveSon). Meta reviews it. Verify the number with the code Meta sends by SMS or call.
3. The new number has its **own Phone number ID**. Put it in the `WHATSAPP_PHONE_NUMBER_ID` value in Render.
4. **Publish the app.** In App settings, add a **Privacy policy URL** (a simple page on your website is enough), then switch the app to **Live**. Meta may also ask you to verify your business before it raises your limits.
5. **Cost.** Meta's pricing page lists 1,000 free service messages a month per business number. A service message is a reply to someone who wrote to you first, which is what your twin does. Beyond that, Meta charges per message, and you add a payment method in WhatsApp Manager. Check Meta's pricing page for Ghana before going big.

Keep the twin about you and your work. Meta has banned general-purpose AI assistants ("ask me anything" bots) from WhatsApp since January 2026. Business bots that answer about one business are allowed.

---

# Part B: Telegram

## Step 9. Create the bot

1. In Telegram, open **@BotFather** and send `/newbot`.
2. Give it a name (for example `KraitiveSon Twin`) and a username that ends in `bot` (for example `kraitiveson_twin_bot`).
3. BotFather sends you a **token** like `123456789:AA...`. Keep it safe.
4. Optional polish:
   - `/setdescription` sets what people see before they press Start.
   - `/setuserpic` sets the bot's photo.
   - `/setcommands`, then send `reset - Start a fresh chat`.

## Step 10. Add the secrets to Render

| Name | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | The token from BotFather |
| `TELEGRAM_SECRET` | Your second random word |

Render restarts. **YOUR-SERVER-URL** should now also say `Telegram: /telegram`.

## Step 11. Point Telegram at your server

**Done for @sontwinbot (8 Dec 2026).** To do it again, for example after changing the secret:

1. Put the same two values that are in Render into `my-twin/.env`:

   ```
   TELEGRAM_BOT_TOKEN=your-full-token-from-BotFather
   TELEGRAM_SECRET=your-secret-word
   ```

   The secret must be exactly the same in both places, and use only letters, numbers, `_` and `-`. Render's own "Generate" button can make values Telegram refuses, so make it with the `python3 -c "import secrets..."` command above instead.

2. Run:

   ```bash
   cd /Users/editor/Documents/KraitiveOS/Digital_Twin/my-twin && .venv/bin/python set_telegram.py
   ```

   It checks your token, sets the webhook to `https://my-twin-bot.onrender.com/telegram`, and shows any error Telegram got from your server. It never prints your token.

You should see `setWebhook: OK`. If it shows `Last error: ... 403 Forbidden`, the secret in Render doesn't match `.env`. Fix it in Render, wait until the deploy says **Live**, and run the script again.

## Step 12. Chat with your twin

1. Open `t.me/YOUR_BOT_USERNAME` and press **Start**. The twin says hello.
2. Ask it anything about your work. Send `/reset` for a fresh chat.

Telegram has no test mode and no message limit for bots, so anyone with the link can chat with it straight away.

---

## Test on your Mac first (optional)

Both doors work with ngrok, like the course's Twilio demo:

1. Put the same secrets in `my-twin/.env`.
2. Start the webhook, then ngrok in a second Terminal tab:

   ```bash
   cd /Users/editor/Documents/KraitiveOS/Digital_Twin/my-twin && .venv/bin/python webhook.py
   ```

   ```bash
   ngrok http 5000
   ```

3. Use the ngrok `https://...` address as **YOUR-SERVER-URL** in Step 5 and Step 11.
4. When you're done, point both back at your Render address.

## Troubleshooting

| What you see | Why | Fix |
|---|---|---|
| Meta won't verify the callback URL | Server asleep or still building, wrong word, or URL missing `/whatsapp` | Open YOUR-SERVER-URL first and wait until it loads, then try again. Check the word matches `WHATSAPP_VERIFY_TOKEN` exactly |
| No WhatsApp reply; Logs say `401` | The token expired | Do Step 7 |
| Logs say `131030` | That number isn't in your test list | Add it in Step 3, or go public with Step 8 |
| No reply at all and nothing in the Logs | Not subscribed to `messages`, or `META_APP_SECRET` is wrong (the server rejects Meta's messages) | Redo Step 5.5, and copy the App secret again |
| Telegram: no reply | The secret in Render doesn't match `.env`, or Render is still deploying | Run `set_telegram.py` and read `Last error`. A 403 means the secrets differ. Wait for **Live** in Render, then run it again |
| First reply after a quiet spell takes about a minute | Render's free plan sleeps after 15 minutes without messages | Normal on the free plan. Meta and Telegram resend, so the reply still arrives |
| "Too many messages at once" | Groq's free limit | Wait a minute. The twin already retries once on a smaller model |

## Sources checked (7 Dec 2026)

- Meta, WhatsApp Cloud API Get Started: developers.facebook.com/documentation/business-messaging/whatsapp/get-started
- Meta, Pricing on the WhatsApp Business Platform: developers.facebook.com/documentation/business-messaging/whatsapp/pricing
- Meta, Graph API changelog (v26.0 is the version the code uses; change it with the `GRAPH_API_VERSION` secret): developers.facebook.com/docs/graph-api/changelog
- TechCrunch, WhatsApp bars general-purpose chatbots (Oct 2025): techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform
- Telegram Bot API, setWebhook and secret_token: core.telegram.org/bots/api#setwebhook
