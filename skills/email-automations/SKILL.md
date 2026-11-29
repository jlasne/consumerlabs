---
name: email-automations
description: "Set up the automated emails a list needs: welcome, source-based welcome, stay-active, win-back with a quiet lane, lapsed subscriber win-back, launch and post-purchase. Each flow gets a trigger, a number of emails, timing, a goal and 1 action per email. Use it to build flows from zero or to fix flows that send and earn nothing."
---

# Email automations

Build the emails that send themselves. Each flow starts when a reader acts, runs on set days and asks for 1 thing per email.

This skill decides which flows to build and how each one runs. The email-segmentation skill defines the groups and tags the flows read. The email-writing skill writes each email. Point to them and keep this file on triggers, timing, goals and exits.

## Use this skill when

- Your list has no welcome email, or 1 email and nothing after.
- Readers go quiet and nothing wins them back.
- You launch a product and want the emails planned before day 1.
- Buyers get the same emails as everyone else.
- App users end a trial or cancel and never hear from you.

## How to apply it

1. Ask for the setup: platform, what the owner sells, signup sources, list size and the flows already running.
2. Set the house rules every flow follows (part 1).
3. Pick the flows in build order (part 2).
4. Write a flow card for each one: trigger, emails, timing, goal, 1 action per email, exit and tags (parts 3 to 9).
5. Hand each email to the email-writing skill for the copy.
6. Set the numbers to watch (part 10).
7. Run the flow check (part 11) and return the output format (part 12).

Never invent a number, a result or a source. Use the owner's numbers, or a number from this file with its source. Label any made-up number as an example. Timings marked "house rule" are consumerlabs rules, not benchmarks.

## Part 1. Why flows pay, and the house rules

A campaign goes to everyone on a date you pick. A flow goes to 1 reader at the moment they act.

- Klaviyo flows are 5.3% of sends and nearly 41% of email revenue ([Klaviyo, 2026](https://www.klaviyo.com/products/email-marketing/benchmarks)).
- Automated emails earned $2.87 per send against $0.18 for campaigns ([Omnisend, 2026](https://www.omnisend.com/latest-news/omnisend-study-ecommerce-orders-doubled-in-2025-with-the-top-5-of-brands-driving-over-half-of-growth/)). That is 16x the money per email.
- Automated beehiiv emails got a 13.48% click rate against 4.59% for regular posts ([beehiiv, 2025](https://www.beehiiv.com/blog/2025-state-of-email-newsletters-by-beehiiv)).

The store data covers online shops. The newsletter data points the same way.

### House rules for every flow

1. **1 action per email.** A click on 1 link, a reply or a purchase. Footer exit links do not count.
2. **Max 1 email a day per reader** across flows and issues. A clash moves the flow email 1 day later.
3. **The stop rule.** An unsubscribe, a stop reply or a click on "I'm out" removes the reader within 2 days. Google requires it for bulk senders ([Google, 2024](https://support.google.com/a/answer/14229414)).
4. **Every flow has an entry, an exit and a tag.** A buyer leaves any flow that sells what they bought.
5. **A reply-able sender.** Microsoft asks high-volume senders for a From address that can receive replies ([Microsoft, 2025](https://techcommunity.microsoft.com/blog/microsoft-defender-for-office-365-blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)).

### The tiers flows read

The email-segmentation skill holds the full rules. Here is the short version:

- **Hot:** clicked, replied or bought in the last 30 days.
- **Warm:** opened in the last 30 days, or clicked 31 to 60 days ago.
- **Cooling:** no click or reply for 61 to 90 days.
- **Cold:** no click or reply for 91 days or more.

## Part 2. The flows, in build order

| # | Flow | Trigger | Emails | Timing | Goal |
|---|---|---|---|---|---|
| 1 | Welcome | Signup | 5, plus 1 resend | Day 0, 1, 3, 5, 7 | First reply, first click, first offer |
| 2 | Source-based welcome | Signup with a source tag | 3, then merge | Day 0, 2, 4 | Keep the promise that brought them |
| 3 | Post-purchase | A purchase | 4 | Day 0, 2, 7, 14 | First result, then the next product |
| 4 | Stay-active | 31 days with no click or reply | 2 | Day 45, day 55 | Pull them back before they cool |
| 5 | Cooling Recovery | 61 days with no click or reply | 3, then quiet lane | Day 0, 4, 10 | A "keep me in" click or a reply |
| 6 | Lapsed subscriber | Trial ended or plan expired | 3 | Day 0, 4, 10 (house rule) | A restart |
| 7 | Launch | A product ships | 5 | 3 days before, then day 1, 3, 5, 7 | Sales from readers with intent |

Build flow 1 first. Build flow 3 as soon as the owner sells something. Add 4 and 5 once the list is 60 days old. Flow 6 applies to subscription apps. Flow 7 runs each time a product ships.

## Part 3. Welcome flow

The welcome email is your best shot. Welcome emails average an 83.63% open rate and a 16.6% click rate ([GetResponse, 2023](https://www.getresponse.com/resources/reports/email-marketing-benchmarks)). Regular newsletters in the same data got 3.84% clicks. The first automation email opens 53.43% above the average campaign ([MailerLite, 2026](https://www.mailerlite.com/blog/improve-email-open-rate)). A welcome series earned 51% more revenue per automation than 1 welcome email ([Mailchimp](https://mailchimp.com/resources/single-email-series-choosing-effective-automation-business/)).

| Email | When | Goal | The 1 action |
|---|---|---|---|
| 1 | Within 5 minutes | Prove a person wants your mail | Reply with 1 word, or click to confirm |
| 1 resend | 24 hours later, non-responders only | Catch the missed Email 1 | The same ask as Email 1 |
| 2 | Day 1 | Show your best piece | Click to read it |
| 3 | Day 3 | Tell why you write this | Reply to 1 question |
| 4 | Day 5 | Show proof | Click to see the result |
| 5 | Day 7 | Make the first offer | Click the offer |

- Use "click to confirm" for paid-ad signups and lead magnets. Use "reply with 1 word" for the rest.
- A reply is the first trust signal. Google says mail from an address in a reader's contacts is less likely to be marked as spam ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)).
- Confirmed readers open more. Double opt-in lists averaged 35.72% opens against 27.36% for single opt-in ([GetResponse](https://www.getresponse.com/blog/single-opt-in-vs-double-opt-in)).
- The resend has a source too. MailerLite saw about 45% more opens from a resend to non-openers, in a single case ([MailerLite, 2026](https://www.mailerlite.com/blog/improve-email-open-rate)).
- No proof yet? Skip Email 4 and add it once real proof exists.
- No product yet? Email 5 offers 1 affiliate product, labeled "(affiliate link)".
- Exit: remove `or-onboarding` after Email 5. Buyers from Email 5 get the buyer tag and enter post-purchase.

For an app, the trigger is account creation with an email. The Email 1 action can be "open the app and finish step 1".

## Part 4. Source-based welcome

Match the first 3 emails to where each reader joined. Segments built on signup data earned 54.79% more clicks than unsegmented sends ([Mailchimp, 2017](https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/)). Nearly 48% of Klaviyo flow revenue comes from new buyers, against 16% for campaigns ([Klaviyo, 2026](https://www.klaviyo.com/products/email-marketing/benchmarks)).

Rules:

- Tag every signup with its source through its own form or link.
- Email 1 goes out within 5 minutes and names the source in line 1. It reads like a reply.
- Email 2 goes on day 2 and Email 3 on day 4. Each asks for 1 thing.
- After Email 3 the reader joins the main send. Keep the source tag.

| Source | Email 1 (within 5 minutes) | Email 2 (day 2) | Email 3 (day 4) |
|---|---|---|---|
| X post | Name the post, ask for a 1-word reply | The full idea, 1 link to the deeper issue | Your most-clicked issue on that topic |
| Lead magnet | The download link, which also confirms | 1 quick win from it, ask "done or stuck?" | Your best issue on the same topic |
| Product page | Ask what they want the product to fix | Answer the top buyer question, 1 product link | 1 customer result, 1 link to buy |
| Partner newsletter | Name the partner, ask for 1 confirm click | The issue closest to the partner's topic | Ask which topic they want next |

Product page joiners are close to buying. Omnisend found about 1 in 2 people who click an automated welcome or abandoned-cart email go on to buy ([Omnisend, 2025](https://www.omnisend.com/2025-ecommerce-marketing-report/)).

Partner signups cost cash. SparkLoop advertisers pay $1 to $20 per new subscriber ([SparkLoop](https://sparkloop.app/blog/introducing-partner-programs-and-the-sparkloop-partner-network)). A first email that matches the source helps turn that spend into readers who click.

## Part 5. Post-purchase flow

A buyer scores Hot the day they pay.

| Email | When (house rule) | Goal | The 1 action |
|---|---|---|---|
| 1. Thank you | Within 5 minutes | Deliver and set the first win | Open the product and start step 1 |
| 2. How to use it | Day 2 | Reach the first result | Reply with the first result |
| 3. Upsell | Day 7 | Offer the next tier or a bundle | Click to get the upsell |
| 4. Cross-sell | Day 14 | Offer the product that pairs with it | Click to see product B |

- Trigger: a purchase. Tag `or-buyer-[product]` and `or-postpurchase`.
- The buyer leaves that product's launch emails at once.
- Owns the upsell already? Skip Email 3. Owns product B? Use the next pair or skip Email 4.
- A refund removes the buyer from the flow.
- No second product yet? Send Emails 1 and 2 now. Add 3 and 4 later.
- Exit: remove `or-postpurchase` after Email 4.

## Part 6. Stay-active flow

Catch readers before they cool. Readers active in the last 30 days opened at 8.2% on one sample day ([Twilio SendGrid, 2020](https://www.twilio.com/en-us/blog/insights/email-sunset-policy)). Readers last active 31 to 60 days earlier opened at 1.1%.

- **Trigger:** a hot reader goes 31 days with no click, reply or purchase.
- **Email 1 (day 45 with no click):** 1 best-of piece, the issue with the most clicks in the last 90 days. Action: click it.
- **Email 2 (day 55 with no click):** 1 question about their hardest problem. Action: reply in 1 line.
- **Exit:** any click or reply returns them to the main send. Silence at day 61 starts Cooling Recovery.

## Part 7. Cooling Recovery and the quiet lane

Quiet readers drag down every number. Yahoo warns that mailing people who are not reading will harm delivery and suggests reconfirming inactive readers ([Yahoo, 2024](https://senders.yahooinc.com/best-practices/)).

| Email | When | The 1 action |
|---|---|---|
| Recovery 1 | Day 0 (day 61 with no click or reply) | Click "keep me in" |
| Recovery 2 | Day 4 | Reply with 1 word |
| Recovery 3 | Day 10 | Click "keep me in", or move to the monthly list |

- During the 10 days, these readers get only recovery emails.
- Anyone who answers returns to warm the same day.
- No answer 7 days after Recovery 3? Move them to the quiet lane: 1 best-of email a month with 1 "keep me in" link.
- They stay in the quiet lane until they click or say stop.
- Every footer holds the "I'm out" link and the unsubscribe link.
- Check spam complaints every week. Pause the quiet lane if they pass 0.1% ([Google, 2024](https://support.google.com/a/answer/14229414)).

What good looks like: Klaviyo counts a re-engagement open rate above 10% as a success ([Klaviyo Help](https://help.klaviyo.com/hc/en-us/articles/115000931551-How-to-Run-a-Re-Engagement-Campaign)). The payoff shows up later. 45% of people who got a win-back email read later emails, while 24% read the win-back itself ([Return Path via MarketingProfs, 2014](https://www.marketingprofs.com/charts/2014/25126/how-to-win-back-inactive-email-subscribers)). Never write "45% come back".

## Part 8. Lapsed subscriber win-back (apps)

This part covers the email side only. The win-back skill covers the cancel flow, failed billing and push or in-app messages.

Shorter plans come back more. Monthly churners reactivated at 20%, weekly at 9% and annual at 5% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). RevenueCat lists win-backs and second-time discounts among the lifecycle offers that raise blended revenue per user ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

- **Trigger:** a trial ended without a purchase, or a subscription expired. Frederick James tells builders without Apple's Retention API to message exactly these users ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **Emails:** 3, on day 0, day 4 and day 10 (house rule, the same rhythm as Cooling Recovery).
- **Email 1:** what they had in the app, with their own numbers. Action: 1 tap to restart.
- **Email 2:** the offer matched to the cancel reason. Mobbin's review of cancel flows gives budget a discount and not using a pause ([Mobbin, 2026](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- **Email 3:** the last reminder of the offer, with its real end date. Action: restart.
- **Rules:** the restart link opens the app's subscribe screen. Never make them type payment details again.
- **Exit:** a restart ends the flow and tags the plan again.

Mobbin found discounts are the offer people accept most, and those who take one stay about 5 months longer ([Mobbin, 2026](https://www.youtube.com/watch?v=MQOfPYSYr70)).

Abandoned checkout sits inside the app, not in email. Frederick James made $2,700 from an offer shown when people left checkout ([source](https://x.com/frederickjames/status/2104522475761455536)). Adam Lyttle dropped abandon offers as not worth the Apple review risk ([source](https://x.com/adamlyttleapps/status/2108741876123848822)). Send a checkout email only for a web checkout where you hold the address.

## Part 9. Launch flow

A launch sends 5 emails in 10 days to the readers most likely to buy.

| Email | Day | Who gets it | The 1 action |
|---|---|---|---|
| Interest | 3 days before | Hot and warm | Reply "in" |
| Launch 1: doors open | Day 1 | Hot, warm with intent, interest list, warm without intent | Click to buy |
| Launch 2: the proof | Day 3 | Hot, warm with intent, interest list | Click to see the proof |
| Launch 3: the questions | Day 5 | Hot, warm with intent, interest list | Click to buy |
| Launch 4: last day | Day 7 | Hot, warm with intent, interest list, warm without intent | Click to buy |

- Readers who answer the interest email get `or-intent`.
- Buyers leave the launch the moment they buy and enter post-purchase.
- Cooling and cold readers get no launch emails.
- Proof is real or left out.
- Deadlines are real. If the price stays the same after the launch, cut the price line.

## Part 10. Numbers to watch

| Metric | Healthy range or target | Source |
|---|---|---|
| Welcome email click rate | 16.6% average | [GetResponse, 2023](https://www.getresponse.com/resources/reports/email-marketing-benchmarks) |
| Automation click rate | 13.48% on beehiiv | [beehiiv, 2025](https://www.beehiiv.com/blog/2025-state-of-email-newsletters-by-beehiiv) |
| Flow share of revenue | Nearly 41% from 5.3% of sends | [Klaviyo, 2026](https://www.klaviyo.com/products/email-marketing/benchmarks) |
| Re-engagement open rate | Above 10% | [Klaviyo Help](https://help.klaviyo.com/hc/en-us/articles/115000931551-How-to-Run-a-Re-Engagement-Campaign) |
| Spam complaints | Under 0.1% | [Google, 2024](https://support.google.com/a/answer/14229414) |
| Unsubscribes processed | Within 2 days | [Google, 2024](https://support.google.com/a/answer/14229414) |

Judge welcome flows by clicks and revenue per subscriber. Apple's machine opens make every welcome open rate look high.

## Part 11. The flow check

Mark each line pass or fail. A line that does not apply counts as a pass. Fix every fail and run the list again.

1. The welcome flow exists, and Email 1 goes out within 5 minutes.
2. Every flow card states a trigger, a number of emails, timing and a goal.
3. Every email asks for exactly 1 action.
4. No reader gets more than 1 email a day across flows and issues.
5. Every flow has an exit rule and a tag that comes off at the end.
6. Buyers leave any flow that sells what they bought.
7. Source-based emails name the source in line 1.
8. Cooling and cold readers get no launch emails.
9. Recovery ends in the quiet lane, never a silent delete.
10. Stops are honored within 2 days and hard bounces go the same day.
11. Deadlines and proof in every email are real.
12. Every number came from the owner or carries a source, and house rules say "house rule".

## How to count

- Days: day 0 is the trigger day.
- Emails in a flow: count the resend as its own email.
- Actions: each sentence that asks the reader to click, reply, buy or restart. Footer links do not count.
- Click rate: unique clicks / delivered emails.
- Revenue per subscriber: revenue in a month / subscribers that month.

## Part 12. Output format

1. **Setup:** platform, what the owner sells, sources and the gaps in the data.
2. **Build order:** the flows to build, numbered, with 1 line on why each comes next.
3. **A flow card for each flow:**
   - Trigger
   - Number of emails
   - Timing, day by day
   - Goal
   - The 1 action per email
   - Exit rule and tags set or removed
4. **Numbers to watch:** 3 metrics per flow, each with its target and source.
5. A note that each email goes to the email-writing skill for the copy.
6. One line: "Flow check: passed X of 12."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/email-automations
