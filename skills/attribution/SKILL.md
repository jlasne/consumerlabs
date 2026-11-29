---
name: attribution
description: "Know which channel brings paying users: an onboarding question, creator and offer codes, UTM and App Store campaign links, the basics of SKAdNetwork and Apple Ads attribution, when an MMP like AppsFlyer is worth it, how to tie RevenueCat or Stripe revenue to the source, and a simple weekly report. Use it before you spend on a new channel, when you cannot tell what drives sales, or to set up tracking for ads and creators."
---

# Attribution

Know which channel brings paying users. Start with 1 question in onboarding and 1 code or link per source. Read revenue per source every week.

This skill works on its own. Every builder number in it has its source next to it. Every tool feature links to the tool's own docs. For creator deals and briefs, use the ugc-creators skill. For running the ads, use the meta-ads and apple-ads skills.

## Use this skill when

- You cannot tell which channel brings your paying users.
- You start paid ads or a creator program and need tracking first.
- You want to know if an MMP is worth the cost.
- Your ad dashboard and your revenue tell different stories.
- You need a weekly report that ranks channels by revenue.

## How to apply it

1. Collect the inputs (part 1).
2. Pick the stack for the user's stage (part 2).
3. Add the onboarding question (part 3).
4. Give each creator and partner a code (part 4).
5. Tag every link you control (part 5).
6. Turn on store attribution for paid channels (part 6), and an MMP only if part 7 says so.
7. Tie revenue to the source (part 8).
8. Build the weekly report (part 9).
9. Run the check (part 10) and return the output format (part 11).

Never invent a number, a result or a tool feature. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example. If a tool feature is not in this file, tell the user to check that tool's official docs.

## Part 1. Why it matters and the inputs

Views and clicks are not sales. Revenue per source is the number.

- George Lampropoulos got 200K views from influencers for a new app and not a single sale ([source](https://x.com/GeorgeLampro20/status/2121033609389756670)).
- Kyan Santiago-Callin had a Meta ad at a 19% click rate with zero purchases. Another at 1.5% returned 4x ([source](https://x.com/kyanbuilds/status/2125341490121499003)).
- Chris Raroque posts his builds on YouTube and X. Only 5% of his paid users come from his socials ([source](https://x.com/raroque/status/2123422730590581085)).
- Connor (@BusDownBonnor) went from $0 to $160K MRR. He credits tracking only the data that brings sales ([source](https://x.com/BusDownBonnor/status/2006431365152317854)).

### Ask for these

- **Channels live today:** organic posts, creators, Apple Ads, Meta, TikTok, SEO, referrals, press.
- **Platforms:** iOS, Android, web checkout.
- **Revenue tool:** RevenueCat, Stripe or both.
- **Ad spend per channel per week,** if any.
- **Current tracking:** onboarding question, codes, links, MMP.

## Part 2. Pick the stack for your stage

Add a layer only when you spend money on a channel it measures.

| Stage | Add this | Tools |
|---|---|---|
| No paid spend | Onboarding question, creator codes, tagged links | Your onboarding, RevenueCat attributes |
| Creators | 1 code per creator | Onboarding code field or App Store offer codes |
| Web checkout | UTM codes on payment links | Stripe Payment Links |
| Apple Ads | Apple's attribution token | AdServices, RevenueCat Apple Ads integration |
| Meta or TikTok spend | Server-side purchase events, then an MMP at scale | RevenueCat to Meta, AppsFlyer or Singular |

### When an MMP is worth it

- An app stack post says MMPs pay off only if you run paid ads. They are expensive for indie developers ([source](https://x.com/frederickjames/status/2101642058976862678)).
- That post listed Singular at 15K free installs then 5 cents per install. AppsFlyer was 12K free installs then 7 cents (same source). Prices change. Check the vendor's page first.
- AppsFlyer lists a free Zero plan and a pay-as-you-go Growth plan ([AppsFlyer pricing](https://www.appsflyer.com/pricing/)).
- Frederick James puts an MMP such as AppsFlyer or Singular between the app and the ad platform. He maps specific events ([source](https://x.com/frederickjames/status/2091503229146194334)).
- Marco (@maxzrco) runs paid ads aimed at the US and uses AppsFlyer ([source](https://x.com/maxzrco/status/2123511811412840735)).

## Part 3. The "how did you hear about us" question

This is the cheapest signal and it catches what links miss.

- Viewers see a video several times and remember the name. Then they search the App Store later. Search installs can come from those videos ([source](https://www.youtube.com/watch?v=Qh314MypshM)).
- Wrestle AI asks an attribution question inside onboarding, after social proof and before the profile build ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- Adrian (@adrianabelarde) reached $1,300 MRR on Anim8 with no marketing ([source](https://x.com/adrianabelarde/status/2100169765163851805)). The Lab's lesson: ask each new subscriber how they found the app and build around the top source ([consumerlabs.app](https://www.consumerlabs.app/)).

### How to build it

1. Put it on its own onboarding screen before the paywall.
2. Ask 1 question: "Where did you hear about us?"
3. List 5 to 8 options, in random order: TikTok, Instagram, YouTube, App Store search, a friend, a creator, a website, other.
4. If they pick "a creator", show the creator names or a code field.
5. If they pick "other", show a short text field.
6. Save the answer on the user. In RevenueCat, set it as a custom attribute with `setAttributes` ([RevenueCat docs](https://www.revenuecat.com/docs/customers/customer-attributes)).
7. Keep the answer forever. Read it next to revenue, never next to installs alone.

Before: "How did you find us? (optional)" on the last screen with 1 free text box.
After: "Where did you hear about us?" on screen 3 with 7 tap options and a creator list.

## Part 4. Creator codes and offer codes

The ugc-creators skill covers deals and briefs. This part covers the tracking.

- Adrian Partain puts a creator code in onboarding to track each creator (Adrian Partain, Nov 2026 post).
- His app growth iceberg puts "referrals with offer codes" at level 5, where few builders go (Adrian Partain, Nov 2026 post).

### 2 ways to run codes

**A code field in your onboarding.** Free and works on every platform. Save the code as a custom attribute. Map each code to 1 creator.

**App Store offer codes,** for subscriptions on iOS. Apple's docs say ([App Store Connect help](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-offer-codes)):

- Custom codes carry a name you pick, like SPRINGPROMO. Apple pitches them for large campaigns.
- People redeem them through a redemption URL or inside your app.
- In-app redemption needs iOS 14 or later and the right StoreKit method.
- Each customer redeems 1 code per offer.
- Each app can have up to 1 million codes per quarter.

Give each creator 1 custom code with their name in it. The code gives the viewer a reason to type it, so more installs carry a source.

## Part 5. Tag every link you control

### UTM codes on web links

Use the same 3 fields on every link:

- `utm_source`: the place, like tiktok or a creator handle.
- `utm_medium`: the type, like creator, paid or email.
- `utm_campaign`: the push, like nov-launch.

Write them in lowercase with dashes. Keep a sheet of every link you made.

### Stripe Payment Links

Stripe accepts `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` on a payment link ([Stripe docs](https://docs.stripe.com/payment-links/url-parameters)). From the same page:

- Set the confirmation behavior to redirect. The redirect URL then carries the UTM codes.
- Each code stays under 150 characters, with letters, numbers, dashes or underscores.
- `client_reference_id` attaches your own ID to the payment. It comes back in the `checkout.session.completed` webhook.

Ilias Ism tracks every visitor to Stripe ([source](https://x.com/illyism/status/2119363700788248943)). In 30 days of agent-run SEO, his organic search revenue rose 79% ([source](https://x.com/illyism/status/2122901014613217626)). He could see it because revenue was tied to the source.

### App Store campaign links

App Store Connect builds links with a provider token `pt` and a campaign token `ct` ([App Store Connect help](https://developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns)). From the same page:

- Analytics shows impressions, product page views, downloads, sales and subscriptions per campaign token.
- A first download within 24 hours of the link counts for that campaign.
- If a person taps 2 campaign links, the most recent one gets the credit.
- A campaign shows once it has first-time downloads from at least 5 people.
- Campaigns appear in Analytics at least 24 hours after launch.

Make 1 campaign token per creator, post or partner. Put the link in bios and descriptions.

### Google Play install referrer

The Play Install Referrer API returns the referrer URL, the click time and the install start time ([Android docs](https://developer.android.com/google/play/installreferrer)). Put your UTM codes in the Play link and read them on first launch.

## Part 6. Store attribution basics: SKAdNetwork and Apple Ads

### SKAdNetwork

Apple's docs say ([Apple docs](https://developer.apple.com/documentation/storekit/skadnetwork)):

- It helps advertisers measure campaigns while it keeps users private.
- The postback Apple signs holds no user or device data.
- Apps can call it without App Tracking Transparency permission.
- From iOS 16.1 an app can update conversion values in 3 windows, for up to 3 postbacks.
- Apple sets a data tier per download to protect crowd anonymity. Small campaigns get less detail.
- For App Store campaigns, Apple points to AdAttributionKit.

What this means for you: ad networks get totals per campaign, late and with less detail on small spend. Use it for channel totals. Use your own question and codes for detail.

### Apple Ads attribution

- The AdServices framework gives your app a token. You send it to Apple's server and get back the Apple Ads campaign record ([Apple docs](https://developer.apple.com/documentation/adservices)).
- RevenueCat does this for you. Call `enableAdServicesAttributionTokenCollection()` after you configure the SDK ([RevenueCat docs](https://www.revenuecat.com/docs/integrations/attribution/apple-search-ads)).
- Its charts then filter by campaign, ad group and keyword. Data can take up to 7 days to appear (same source).
- From September 2026, Apple returns no attribution for ad groups that use age or gender targeting (same source). Remove that targeting to keep the data.

## Part 7. MMPs: AppsFlyer and others

An MMP (mobile measurement partner) matches installs to ads across networks. It also sends your in-app events back to each network.

Use 1 only when part 2 says so. Named in the proof: AppsFlyer and Singular. Adjust and others exist too. Check each one's official docs for features and price before you pick.

### RevenueCat with AppsFlyer

RevenueCat's docs say ([RevenueCat docs](https://www.revenuecat.com/docs/integrations/attribution/appsflyer)):

- The link runs both ways. AppsFlyer IDs go into RevenueCat, and purchase events go to AppsFlyer.
- RevenueCat is not an attribution network. It cannot tell which ad drove an install.
- Set the AppsFlyer ID with `setAppsflyerID()`. Without it, events may not be delivered.
- Call `collectDeviceIdentifiers()` after the SDK is configured and before the first purchase.
- Remove client-side revenue tracking, or AppsFlyer counts purchases twice.

### Meta without an MMP

RevenueCat can send trial starts, conversions and renewals to Meta through the Conversions API ([RevenueCat docs](https://www.revenuecat.com/docs/integrations/attribution/meta-ads)). Keep the Meta SDK for installs. Remove client-side purchase events for the same events. The meta-ads skill covers the campaign side.

## Part 8. Tie revenue to the source

### In RevenueCat

RevenueCat reserves attribution attributes: `$mediaSource`, `$campaign`, `$adGroup`, `$ad`, `$keyword` and `$creative` ([RevenueCat docs](https://www.revenuecat.com/docs/customers/customer-attributes)). From the same page:

- You fill them yourself from your question, your code or your MMP.
- Once set for a subscriber, they cannot change. Set them only with the final value.
- Custom keys hold up to 40 characters. Each subscriber can have up to 50 custom attributes.
- Scheduled Data Exports include attributes with transactions.

Map your sources this way:

| Signal | Attribute |
|---|---|
| Onboarding answer | Custom attribute `heard_from` |
| Creator code | `$mediaSource` = creator, `$campaign` = the code |
| MMP result | Reserved attributes from the MMP |
| Apple Ads token | Filled by the RevenueCat integration |

### In Stripe

Read the UTM codes on the redirect and `client_reference_id` on the webhook (part 5). Store both on the customer.

### Use the source in the app

- Kyan sends paid users to paywalls with fewer free trials. Organic users see other paywalls, with a trial or a lower price ([source](https://www.buzzsprout.com/2522779/episodes/20189868-kyan-santiago-callin-he-went-from-broke-college-student-to-an-84k-month-app-full-story)).
- Frederick James notes paywalls can change by ad attribution or referrer platform, if done the right way ([source](https://x.com/frederickjames/status/2114347402819690646)).

### Wait for late revenue

Freemium apps keep converting users into week 6 and beyond. A day-7 report cuts off revenue still coming in ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). Read each weekly cohort again at 30 days.

## Part 9. The weekly report

1 table per source, every Monday.

| Source | Spend | Installs | Trials | New payers | Revenue | Cost per payer | Revenue per install | Share of "heard from" |
|---|---|---|---|---|---|---|---|---|

### A row from a real week

Marco spent €897 on ads in 1 week. He got 397 installs, 26 new subscriptions and $889 in revenue ([source](https://x.com/maxzrco/status/2123817394950782987)). His row: about €2.26 per install, €34.50 per payer and $2.24 revenue per install. His verdict: "That's revenue, not profit. Not worth it yet."

### Rules for reading it

- Rank sources by revenue and new payers, never by installs or views.
- Use the same date range for spend and revenue.
- Compare the tracked numbers with the question answers. A gap means a source your links miss.
- Watch spillover. Superwall's guest got 10 million views on X and their paid cost per acquisition dropped about 25% for a month ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- Treat a single-source claim as a lead to test. Jake Silverstein credits 1 short from 11 months ago with close to $100K in revenue this year. That is his own attribution with no breakdown ([source](https://x.com/lazyjakee/status/2123648974976696655)).
- Change 1 thing at a time. The Lab logged a rating ask added with a new paywall, then 3 to 4% paywall conversion. Both changed at once, so the cause stays unknown ([consumerlabs.app](https://www.consumerlabs.app/)).
- Pair the numbers with users. Chris Raroque ran 30 onboarding calls in 2 weeks and shipped 933 updates from what he saw ([source](https://x.com/raroque/status/2120267991514337332)).

## Part 10. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. Onboarding asks "Where did you hear about us?" before the paywall.
2. The answer is saved on the user and read next to revenue.
3. Every creator and partner has 1 code or 1 campaign link.
4. Every web link carries `utm_source`, `utm_medium` and `utm_campaign`.
5. Stripe payment links redirect, so the UTM codes come back.
6. Apple Ads token collection is on, if the user runs Apple Ads.
7. An MMP runs only with paid ads, and its price was checked on the vendor's page.
8. Purchase events reach each ad network once, never twice.
9. RevenueCat attributes are set once with final values.
10. The weekly report ranks sources by revenue and new payers.
11. Spend and revenue use the same date range.
12. Each weekly cohort is read again at 30 days.
13. Every tool feature in the plan links to the tool's docs.
14. Every number in the plan came from the user or carries a source.

## How to count

- **Cost per install:** spend divided by installs from that source.
- **Cost per payer:** spend divided by new paying users from that source.
- **Revenue per install:** revenue from that source's installs divided by those installs.
- **Share of "heard from":** answers naming that source divided by all answers.
- **Return on spend:** revenue from that source divided by its spend. Below 1 loses money.
- Marco's week: €897 divided by 26 payers is about €34.50 per payer. $889 divided by 397 installs is about $2.24 per install.

## Part 11. Output format

Return these, in this order.

1. **Inputs used:** channels, platforms, revenue tool and spend. Mark any missing input.
2. **Stack:** the rows from part 2 that apply, and what to skip for now.
3. **Onboarding question:** the screen copy and the options list.
4. **Codes and links:** a table with source, code or link, and the attribute it fills.
5. **Setup steps:** numbered, each with the docs link.
6. **Weekly report:** the table with the user's numbers, or empty with the columns.
7. **This week:** 3 next steps, each with the number to watch.
8. One line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/attribution
