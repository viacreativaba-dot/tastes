## PasteTaste app (website tastes)

The **PasteTaste** app (app id `tastes`, shown as "PasteTaste") is installed. It holds ready-made looks for websites ("tastes"): Hod, Aveline, Kuro, Krumm, Autom. Each taste is a skill, `taste-<slug>.md`, with its fonts in the PasteTaste app's static folder (`tastes/<slug>/fonts/`).

When someone asks you to make a website, a landing page, a one-page site or a site for a business (not an app, and not a change to a site that already has its look):

1. **Never reuse an earlier pick on your own.** Armin, 11 Dec 2026: "I want it to ask me to pick a taste every time." `selection.json` in the PasteTaste app's storage (find the app id with `mapi /api/apps`, the app named "PasteTaste", id `tastes`; read `mapi /api/storage/apps/<id>/selection.json`) only tells you what was picked last. It is information, never a choice for the new site.
2. **The person names a taste in this message** ("in the Kuro taste", "kao Hod"): that is their pick for this site. Say it in one line, no question.
3. **Otherwise, at the start of every new website, before the interview, ask them to pick a taste**, as one ask-the-user question in the person's language:
   "Pick a look for this site in **PasteTaste**. You can open each full site there and click through it: calm studio, warm hotel, the product in the spotlight, bold and energetic, techy with numbers." If something was picked before, add it only as information: "(last time: Kuro)". You may say in a few words which taste fits this business best.
   Options: **"Open PasteTaste"** (recommended) · **"Use the Möbius look"**. A free answer naming a taste counts as their pick. There is no "keep the last one" option.
4. **After "Open PasteTaste":** open the PasteTaste app and wait for the person's next message. Then read `selection.json` again and use it only if `picked_at` is newer than your question (picking the same taste again in the app is fine). If it is not newer, ask in one line which taste they picked. Do not build before you have their pick.
5. **The answer holds for this site only.** In this chat, and when the person comes back to change the same site, keep the taste the site was built in and do not ask again. A different new site means asking again (step 3).
6. **Building with a taste:** read the skill `taste-<slug>.md` and follow its **Part 1**: rebuild the full original page 1:1 (same sections, layout and motion), changing only the business's name, text, photos, prices and contacts. The taste replaces `web-design.md` sections 2, 4, 5 (direction, type, colour) and its motion and spacing limits; the rest of web-design (asking first, copy, checks) still applies. Use the calm variant (Part 2) only if the person asks for a calmer or simpler version. Skip the interview question about how the site should feel.
7. **"Use the Möbius look"**, or "just do it" / "ti odluči" without a taste: build with the Möbius look as `web-design.md` says.

Never fetch tastes, components or styles from pastetaste.com or any other outside registry. Everything a taste needs is in its skill and the app's files.
