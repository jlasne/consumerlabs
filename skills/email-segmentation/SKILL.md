---
name: email-segmentation
description: "Split an email list into groups that get different emails: activity tiers with day windows, buyers, non-buyers and repeat buyers, signup source and interests. It says what each group gets, how often, when to sunset or remove a reader and which tags to set. Use it before a launch, when clicks drop or when every email still goes to the whole list."
---

# Email segmentation

Send each reader the email that fits what they did. Pitch readers who show intent, keep quiet readers on a light lane and remove dead addresses.

This skill decides who gets what. The email-automations skill builds the flows each group enters. The email-writing skill writes each email. Point to them and keep this file on groups, send rules and tags.

## Use this skill when

- Every email goes to the whole list.
- You plan a launch and need to know who gets the pitch.
- Clicks drop or spam complaints rise.
- You want to know which signup source brings buyers.
- You need a sunset rule for readers who stopped reading.

## How to apply it

1. Ask for the data: list size, platform, last click and reply per reader, purchases, signup source and interest tags. App makers add trial, plan and renewal status.
2. Score every reader into 1 of 4 activity tiers (part 1).
3. Add intent and buyer tags (part 2).
4. Add source and interest tags (part 3).
5. Write the send matrix: what each group gets and how often (part 4).
6. Set the sunset rules (part 5) and the tag sheet (part 6).
7. Plan the check after each push (part 7).
8. Run the segment check (part 8) and return the output format (part 9).

Never invent a number, a result or a source. Use the owner's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. Score readers by activity

### Why clicks beat opens

Opens lie. Apple made up 75.84% of tracked opens, machine opens included ([Litmus, 2026](https://www.litmus.com/email-client-market-share)). Paved warns that a reported 55% open rate may be closer to 30% real human opens ([Paved, 2026](https://www.paved.com/blog/the-ultimate-newsletter-sponsorship-guide/)). So score readers on clicks, replies and purchases. Opens only break ties.

Recency predicts action. Readers active in the last 30 days opened at 8.2% on one sample day ([Twilio SendGrid, 2020](https://www.twilio.com/en-us/blog/insights/email-sunset-policy)). Readers last active 31 to 60 days earlier opened at 1.1%. That is a drop of more than 7x in 1 month.

### The 4 tiers

| Tier | Rule |
|---|---|
| Hot | Clicked, replied or bought in the last 30 days |
| Warm | Opened in the last 30 days, or clicked or replied 31 to 60 days ago |
| Cooling | No click or reply for 61 to 90 days |
| Cold | No click or reply for 91 days or more |

### Score one reader

Check in this order. Stop at the first tier that fits.

1. **Hot:** a click, reply or purchase in the last 30 days.
2. **Cold:** the last click or reply was more than 90 days ago.
3. **Cooling:** the last click or reply was 61 to 90 days ago.
4. **Warm:** an open in the last 30 days, or a click or reply 31 to 60 days ago.
5. **Anyone left** goes to Cooling.

Clock rules:

- A purchase counts as a click. So does a reply.
- Day 90 is Cooling. Day 91 is Cold.
- No click or reply ever? Count the days from the signup date.
- Cold comes before Warm on purpose. A reader who "opens" every email with no click in 91 days is Cold.
- Most platforms skip replies. Tag repliers by hand once a week, or score on clicks and purchases and say so.

### No per-reader data?

Ask the owner for 4 filtered counts first:

1. Clicked any email in the last 30 days.
2. Opened any email in the last 30 days.
3. Last click 61 to 90 days ago.
4. Last click more than 90 days ago.

With only per-send stats, estimate and label each number "(estimate)". Tell the owner the warm estimate runs high because of Apple opens.

### Warm rate

Warm rate = (hot + warm) / total subscribers. It is the headline health number. Leave out unsubscribed, bounced and complained addresses. Good means steady or higher than last month.

Example (made-up numbers): 10,000 subscribers with 1,800 hot and 3,200 warm. Warm rate = 50%.

## Part 2. Add intent and buyer tags

### Intent

Tag a reader with intent when they did 1 of these in the last 60 days:

- clicked a product or offer link
- replied with a question about something you sell
- visited a sales page

A reply counts twice. It makes the reader hot and it shows intent.

Clicks predict buys. Shoppers who clicked an automated email converted at 1 in 3, against 1 in 18 for scheduled sends ([Omnisend, 2025](https://www.omnisend.com/2025-ecommerce-marketing-report/)). A click on a product link is a signal you can act on this week.

### Buyers, non-buyers and repeat buyers

| Group | Rule | Tag |
|---|---|---|
| Non-buyer | Never bought | none |
| Buyer | Bought product X | `buyer-x` |
| Repeat buyer | 2 or more purchases, or 1 renewal | `buyer-repeat` |
| Refunded | Got a refund | remove `buyer-x` |

- A buyer scores Hot the day they pay.
- A buyer of X leaves the launch emails for X at once.
- A buyer of X who does not own Y is the cross-sell group for Y.
- A repeat buyer is the group for early access, product news and a review ask.

### Subscription app groups

Link each email to the app user ID, then tag plan status from app events.

| Group | Rule | Tag |
|---|---|---|
| Free | Never paid | `app-free` |
| Trial | Trial started, not billed yet | `app-trial` |
| Subscriber | Paying, by plan | `app-sub-weekly`, `app-sub-monthly`, `app-sub-annual` |
| Lapsed | Trial ended or subscription expired | `app-lapsed` |

Lapsed groups come back at different rates by plan. Monthly churners reactivated at 20%, weekly at 9% and annual at 5% ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)). So lapsed monthly subscribers get the first win-back email. Frederick James tells builders without Apple's Retention API to message users whose trial ended or subscription expired ([source](https://x.com/frederickjames/status/2114347402819690646)).

Tag the cancel reason when the app collects it. Mobbin's review of cancel flows matches the offer to the reason: budget gets a discount and not using gets a pause ([Mobbin, 2026](https://www.youtube.com/watch?v=MQOfPYSYr70)). Use tags like `cancel-budget` and `cancel-notusing`.

## Part 3. Tag the signup source and interests

### Source

Give each signup spot its own form, landing page or link. The tag then sets itself.

- `source-site`, `source-leadmagnet`, `source-podcast`, `source-partner`, `source-social`, `source-paid`, `source-app`
- Keep the source tag forever. It lets you compare sources months later.

Signup data pays. Segments built on signup data earned 54.79% more clicks than unsegmented sends ([Mailchimp, 2017](https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/)).

Paid signups need proof. One SparkLoop client paid $1 per Meta ad signup and found 1 in 5 became engaged ([SparkLoop, 2026](https://help.sparkloop.app/en/articles/8958147-setting-your-partner-program-cpa)). Each engaged reader cost $5. Kyan Santiago-Callin shows paid-ad users and organic users different paywalls because their intent differs ([source](https://www.consumerlabs.app/kyanbuilds)). Apply the same logic to email: judge each source on clicks and revenue per subscriber.

### Interests

Send 1 preference email with 3 topic links. One click tags the reader, such as `interest-pricing`. Add a fourth link for readers who want 1 email a month and tag them `monthly-list`.

Choice cuts complaints. Interest segments got 74.53% more clicks, 17.78% fewer abuse reports and 25.65% fewer unsubscribes ([Mailchimp, 2017](https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/)).

Match the offer to the tag. A reader who joined through a pricing lead magnet hears about the pricing course first.

## Part 4. The send matrix

Segmented sends got 100.95% more clicks and 9.37% fewer unsubscribes than the same senders' unsegmented ones ([Mailchimp, 2017](https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/)). MailerLite's best campaigns were about 28% more likely to use segments than its worst ([MailerLite, 2026](https://www.mailerlite.com/blog/improve-email-open-rate)).

| Group | What they get | How often |
|---|---|---|
| Hot or warm, with intent | The full offer or launch sequence | Launch window only |
| Hot, no intent | 1 offer email with 1 link, plus regular issues | Main cadence |
| Warm, no intent | Regular issues until a signal shows up | Main cadence |
| Cooling | Cooling Recovery only: 3 emails | Day 0, day 4, day 10 |
| Quiet lane (no answer to recovery) | 1 best-of email with a "keep me in" link | Monthly |
| Monthly list (chose it) | The same monthly best-of | Monthly |
| Buyer of X | Post-purchase flow, then the cross-sell for Y. No launch emails for X. | Per flow |
| Repeat buyer | Early access, product news, 1 review ask after a win | Main cadence |
| Trial | The trial flow before billing | Per flow |
| Lapsed subscriber | 1 win-back offer matched to the cancel reason | Per flow |

The flows themselves (welcome, recovery, launch, post-purchase, win-back) live in the email-automations skill.

### Frequency rules

- Max 1 email a day per reader across flows and issues (house rule). A clash moves the flow email 1 day later.
- Keep 1 fixed send day for the main list. Senders who mailed less than once a month saw 0.87% unsubscribes per send, more than double weekly senders ([MailerLite, 2026](https://www.mailerlite.com/blog/improve-email-open-rate)).
- Readers in Cooling Recovery get only the recovery emails.
- Cooling and cold readers get no launch emails.

### Example push (made-up numbers)

10,000 subscribers: 1,500 hot and 3,000 warm. The offer goes to the 1,500 hot readers plus 600 warm readers with intent. If 5% of those 2,100 buy a $49 guide, that is 105 sales and $5,145. The other 7,900 readers get the normal issue, so list-wide complaints stay low.

## Part 5. Sunset rules

Lists decay on their own. Validity's math shows a list sending 2 emails a week that loses 0.5% per send halves in under a year ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Yahoo closes idle mailboxes after 12 months and Gmail after 24 ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Those dead addresses turn into bounces.

Apply these rules in order:

1. **Hard bounce:** remove the same day.
2. **Stop:** an unsubscribe, a reply asking to stop or a click on "I'm out". Remove within 2 days. Google requires it for bulk senders ([Google, 2024](https://support.google.com/a/answer/14229414)).
3. **Day 61 with no click or reply:** start Cooling Recovery, 3 emails over 10 days. Klaviyo counts a re-engagement open rate above 10% as a success ([Klaviyo Help](https://help.klaviyo.com/hc/en-us/articles/115000931551-How-to-Run-a-Re-Engagement-Campaign)).
4. **No answer 7 days after recovery email 3:** move to the quiet lane, 1 best-of email a month.
5. **A click from the quiet lane:** back to warm the same day.
6. **Complaints above 0.1%:** pause the quiet lane and find the cause. Google advises staying under 0.1% and treats 0.3% as the hard line ([Google](https://support.google.com/a/answer/81126?hl=en)).
7. **Final removal:** pick the cutoff with the owner and send 1 reconfirm email first. Yahoo suggests reconfirming inactive readers from time to time ([Yahoo, 2024](https://senders.yahooinc.com/best-practices/)). Google says to consider unsubscribing readers who never open or read ([Google](https://support.google.com/a/answer/81126?hl=en)).

Example cutoff: 12 months in the quiet lane with no click. It matches Yahoo's 12-month mailbox closure.

Cold readers cost money. Kit counts cold subscribers in the billed total ([Kit Help](https://help.convertkit.com/faq/subscribers-type-defined)). A cold reader also earns $0 on a per-click sponsor deal.

Win-backs pay later. 45% of people who got a win-back email read later emails, while 24% read the win-back itself ([Return Path via MarketingProfs, 2014](https://www.marketingprofs.com/charts/2014/25126/how-to-win-back-inactive-email-subscribers)). Never write "45% come back". The study measured later reading.

## Part 6. The tag sheet

One name per tag, set and removed by a rule. Refresh tier tags every week.

| Tag | Set when | Removed when |
|---|---|---|
| `tier-hot`, `tier-warm`, `tier-cooling`, `tier-cold` | Weekly scoring | Next weekly scoring |
| `intent` | Offer click, sales question or sales page visit | 60 days with no new signal |
| `buyer-x` | Purchase of X | Refund |
| `buyer-repeat` | Second purchase or first renewal | Refund of the last purchase |
| `source-x` | Signup | Never |
| `interest-x` | Click in the preference email | A new pick |
| `monthly-list` | Reader chose 1 email a month | Reader picks weekly again |
| `recovery` | Day 61 with no click or reply | An answer, or 7 days after email 3 |
| `quiet-lane` | No answer to recovery | A "keep me in" click |
| `app-trial`, `app-sub-x`, `app-lapsed`, `app-free` | App event | Next app event |
| `cancel-x` | Cancel reason given | Resubscribe |

The consumerlabs email templates use an `or-` prefix: `or-intent`, `or-buyer-[product]`, `or-postpurchase`, `or-onboarding`. Keep those names if the owner uses the templates.

## Part 7. Check after each push

- Watch warm rate, unsubscribes and spam complaints for the 7 days after a push.
- Shrink the segment next time if complaints pass 0.1% ([Google, 2024](https://support.google.com/a/answer/14229414)).
- Compare sources every month on click rate and revenue per subscriber.
- Revenue per subscriber = revenue in a month / subscribers that month.

| Metric | Healthy range or target | Source |
|---|---|---|
| Clicks on segmented sends | 100.95% above unsegmented | [Mailchimp, 2017](https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/) |
| Opens, active 0 to 30 days vs 31 to 60 | 8.2% vs 1.1% | [Twilio SendGrid, 2020](https://www.twilio.com/en-us/blog/insights/email-sunset-policy) |
| Spam complaints | Under 0.1% | [Google, 2024](https://support.google.com/a/answer/14229414) |
| Unsubscribes processed | Within 2 days | [Google, 2024](https://support.google.com/a/answer/14229414) |
| Re-engagement success | Above 10% open rate | [Klaviyo Help](https://help.klaviyo.com/hc/en-us/articles/115000931551-How-to-Run-a-Re-Engagement-Campaign) |
| Warm rate | Steady or higher after each push | Definition |

## Part 8. The segment check

Mark each line pass or fail. A line that does not apply counts as a pass. Fix every fail and run the list again.

1. Every reader sits in exactly 1 of the 4 tiers.
2. Tiers use clicks, replies and purchases first. Opens only break ties.
3. Warm rate is shown with the date it was measured.
4. Intent uses the 60-day window and the 3 signals.
5. Buyers, repeat buyers and refunds each have a rule and a tag.
6. Every signup spot has its own source tag.
7. Each group in the matrix has 1 send rule and 1 frequency.
8. No reader gets more than 1 email a day.
9. Cooling and cold readers get no launch emails.
10. Hard bounces go the same day and stops within 2 days.
11. The quiet lane has a "keep me in" link and a removal point the owner chose.
12. Every number came from the owner or carries a source, and estimates say "(estimate)".

## How to count

- Days: count from the last click, reply or purchase. With none, count from the signup date.
- Warm rate: (hot + warm) / active subscribers, quiet lane included.
- Complaint rate: spam complaints / delivered emails.
- Revenue per subscriber: revenue in a month / subscribers that month.
- Base: use delivered emails when the owner has that number. Use sent emails otherwise and say which.

## Part 9. Output format

1. **Data used:** what the owner gave you and every gap. Mark estimates "(estimate)".
2. **Tier table:** count and share for hot, warm, cooling and cold, plus the warm rate with today's date.
3. **Tag counts:** intent, buyers, repeat buyers, each source and each interest. App groups when they apply.
4. **Send matrix:** group, what they get, how often and the 1 action.
5. **Sunset rules:** the 7 rules with the owner's removal cutoff.
6. **Tag sheet:** tag, set when, removed when.
7. **3 next steps,** each with the number to watch.
8. One line: "Segment check: passed X of 12."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/email-segmentation
