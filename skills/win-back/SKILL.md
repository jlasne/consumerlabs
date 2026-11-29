---
name: win-back
description: "Bring back users who stopped using your app or cancelled: spot them in 4 groups, fix failed billing first, save them at the cancel moment, then send 1 message per channel (push, email, in-app) at the right time with an offer matched to why they left. Use it when churn rises, when you build a cancel flow or when you plan win-back offers."
---

# Bring users back

Find the users who stopped or cancelled. Send each 1 message on the right channel at the right time, with an offer matched to why they left.

## Use this skill when

- Churn is rising, or lapsed users never return.
- You build or fix a cancel flow.
- You plan win-back offers, discounts or a pause option.
- You want push, email or in-app messages for users who left.

This skill covers users who left or went quiet. For pushes to active users, use the push-notifications skill. For the onboarding answers that make win-back messages personal, use the user-personalization skill.

## How to apply it

1. Ask the user for 6 things: the plan mix, the app category, the store split, the cancel reasons, the channels they can reach and the offers they run now.
2. Sort leavers into the 4 groups (part 1).
3. Fix failed billing first (part 2).
4. Build the save moment in the cancel flow (part 3).
5. Plan the timeline and channel for each group (part 4).
6. Pick the offer for each cancel reason (part 5).
7. Write the messages (part 6) and the tracking plan (part 7).
8. Run the check (part 8) and return the output format (part 9).

Never invent a number, a result, a builder or a quote. Use the user's numbers or a number from this file with its source. Label any made-up number as an example.

## Part 1. Spot them: 4 groups

| Group | Signal | First move |
|---|---|---|
| Billing failed | The store reports a failed renewal | Fix the payment (part 2) |
| Cancelled, still paid up | Auto-renew turned off, access not ended yet | Save offer and a reminder of what they lose |
| Expired | Trial ended unpaid or subscription ended | Win-back offer at the right moment |
| Quiet | Still a user, no app open for a set number of days | Re-engage before they cancel |

Set the "quiet" line from how often a good user opens the app. Example: 7 days for a daily app, 21 days for a weekly one.

### Why people leave

- **Most cancels are a choice.** Voluntary unsubscribes are 82.9% of App Store cancellations and 66.3% on Google Play ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Billing breaks more on Android.** Failed billing causes 31% of Google Play cancellations, more than double the App Store's 14% ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Cost and low use lead the reasons.** By category, cost reasons run 25 to 45% of cancels. Not using it enough runs 26 to 40%, and technical issues 3 to 7% ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **AI apps churn faster.** AI-powered apps earn 41% more per payer but churn 30% faster ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).

### When they leave

- **Annual cancels cluster at the start.** Month 1 holds 35% of annual cancellations. Month 12 holds 11%, up from about 5% mid-year ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **The first annual renewal is the hard one.** The median first renewal runs 23 to 40% by category ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).

### Who comes back

- **Plan length decides.** Monthly churners reactivate at 20%, weekly at 9% and annual at 5% within 12 months ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Recurring need decides more.** Productivity reaches 36% monthly reactivation and Gaming 6%. Shopping hits 15.7% on weekly plans, and Travel returns at 8% on annual plans for the next trip ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Need beats campaign timing.** RevenueCat finds reactivation follows whether the need recurs, not when the win-back goes out ([source](https://www.revenuecat.com/state-of-subscription-apps/)). Time your message to the next moment of need.

## Part 2. Fix failed billing first

These users did not choose to leave. Win them back before you spend a discount on anyone.

1. Turn on the store's billing grace period.
2. Show an in-app banner the day billing fails: "Your payment didn't go through. Update it to keep your plan."
3. Send 1 push and 1 email with a link to the store's subscription page.
4. Track recovered renewals as their own number, apart from win-backs.

On Google Play this group is 31% of cancellations ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)). Start there for an Android-heavy app.

## Part 3. The save moment in the cancel flow

If your app has a manage-subscription or cancel screen, this is your best shot. The user is still here.

### The order

1. **1 question, 1 reason.** Mobbin found 2 in 3 apps with an exit survey include an "other" option. Remove it so users name a real reason ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)).
2. **Match the offer to the reason.** Budget gets a discount. Not using it gets a pause. A missing feature gets support or feedback ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)).
3. **Act on the answers.** Mobbin reports 70% of apps do nothing with exit survey answers ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)).
4. **Offer pause before cancel.** RevenueCat names pause over cancel as best practice ([source](https://www.revenuecat.com/state-of-subscription-apps/)). Disney Plus gives a duration picker and a resume date ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)).
5. **Personalize the goodbye.** Show their first name, the exact end date and "no further charges". Add a 1-tap restart ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)).

### Rules

- **Keep cancel easy to find.** Netflix takes 2 steps to cancel and ClassPass takes 8. Mobbin found cancel buttons on every screen build trust and do not drop save rates ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- **Remind them what they give up, in their terms.** Mobbin says generic templates fail ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)). Use their goal and their progress.
- **Ask every leaver why.** George Lampropoulos would pay a $30 refund "in exchange for potentially lowering your churn by 10%" ([source](https://x.com/GeorgeLampro20/status/2123728017084371126)). Collect reasons in 1 sheet and fix the most repeated one.

Before: "Are you sure? You'll lose access to all premium features."
After: "Sam, you logged 41 runs since March. Pause for 1 month and keep your plan?" (example)

## Part 4. After they leave: timing and channels

### The timeline

| When | Group | Channel | Message |
|---|---|---|---|
| 30 seconds after cancel | Cancelled, app still installed | Push | A discount offer, per Frederick James ([source](https://x.com/frederickjames/status/2114347402819690646)) |
| Same day | Cancelled | In-app and email | Goodbye with end date and 1-tap restart |
| A few days before access ends | Cancelled, still paid up | Push or email | What they lose, with their own numbers |
| Day access ends | Expired | Push | Frederick James notifies users whose trial ended or subscription expired ([source](https://x.com/frederickjames/status/2114347402819690646)) |
| Day 0, 4 and 10 | Expired or quiet, with email | Email | 3 emails, 1 action each (consumerlabs.app email playbook, [source](https://www.consumerlabs.app/)) |
| Next moment of need | Expired | Push or email | Tied to the need: the next trip, the next season, the next exam |

Timings without a source above are a starting plan. Test them.

### Channel rules

- **Push** reaches only users who kept the app and opted in. Marketing pushes stay at 1 to 2 a week ([Frederick James](https://x.com/frederickjames/status/2114347402819690646)).
- **Email** reaches users who uninstalled. Count clicks and replies, since Apple logs opens no person made. In a Return Path study, 45% of people who got a win-back email read later emails. Only 24% read the win-back itself. That measures reading, not return ([consumerlabs.app](https://www.consumerlabs.app/)).
- **In-app** reaches quiet users who still open the app. A 1-tap restart banner like Netflix's makes coming back easy ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- **In-app paywall for quiet free users.** A paywall on app open once a week drove 15% of new revenue without backlash, per RevenueCat ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Apple's Retention API.** Frederick James says it can cut churn by 20% "according to good data", and advises applying for access ([source](https://x.com/frederickjames/status/2114347402819690646)). Treat 20% as his claim.

## Part 5. The offer

Match the offer to the reason. Then test its size.

| Cancel reason | Offer | Note |
|---|---|---|
| Too expensive | Discount for a set number of months | Discounts are the most accepted offer ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)) |
| Not using it | Pause with a resume date | Pause before cancel ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)) |
| Missing feature | Support reply or a feature date | Answer by hand |
| Technical issue | Fix, then a free week (example) | Say what you fixed |
| Billing failed | No offer, fix the payment | Part 2 |

### Rules

- **Discounts keep people.** Mobbin found people who take a discount stay about 5 months longer, and 1 in 10 still pay after a year ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- **Start small.** Mobbin's example opener is 10% off, which shifts the user from cancelling to exploring options ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)). Mobbin saw apps go as high as 80% off ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)). Test up from small.
- **Watch who a discount brings back.** MediaFast: "The cheaper the plan, the louder the complaints and the lower the effort" ([consumerlabs.app](https://www.consumerlabs.app/)). Judge a discount by refunds and early cancels too.
- **Never make them re-enter payment details.** RevenueCat lists it as best practice for lifecycle offers ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Use honest deadlines.** Frederick James lists limited-time or random offers that pressure or mislead among tactics Apple bans ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **Spend where people return.** Monthly churners come back at 20% and annual at 5% ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)). Put the offer budget on the groups that return.

## Part 6. The messages

### Rules for every win-back message

- Open with their own number: runs logged, words learned, money saved.
- Say what they get back if they return.
- 1 action, with a deep link to the restart or the offer.
- Use their name and the goal they picked in onboarding.
- Skip guilt: no "We miss you", no "You forgot".
- Write it with the copywriting rules: short words, data over adjectives.

### Templates (fill the brackets)

**Push, 30 seconds after cancel:**
"[Name], keep [goal] going for [offer]. Tap to stay."

**Push, the day access ends:**
"Your [plan] ended today. Your [number] [items] are saved. Restart in 1 tap."

**Email 1, day 0:**
Subject: "Your [number] [items] are saved"
Body: 1 line on what they built. 1 line on the offer. 1 link: "Restart my plan".

**Email 2, day 4:**
Subject: "1 question about [app]"
Body: "Why did you stop? Reply with 1 word." Answer every reply by hand.

**Email 3, day 10:**
Subject: "Last note from me"
Body: the offer once more, then the date it ends.

**In-app banner, quiet user:**
"[Number] days since your last [action]. Pick up at [next step]."

### Before and after

Before: "We miss you! Come back and see what's new."
After: "Sam, your 41 runs are saved. Restart today and get 1 month at 50% off." (example)

Before: "Last chance!!! Huge discount inside."
After: "Your 50% offer ends Sunday. Your plan picks up at week 6." (example)

## Part 7. What to measure

| Number | Definition |
|---|---|
| Save rate | Users who opened the cancel flow and stayed, divided by users who opened it |
| Reactivation rate | Churned users active again within 12 months, as RevenueCat measures it ([source](https://www.revenuecat.com/state-of-subscription-apps/)) |
| Saved-user reactivation | Mobbin's second metric: the reactivation rate of the users you saved ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)) |
| Billing recovery | Failed renewals recovered, divided by failed renewals |
| Revenue per returned user | Revenue from returners, divided by returners |
| Re-churn | Returners who cancel again within 1 billing cycle |

### What good looks like

- Compare your reactivation with RevenueCat's medians: 20% monthly, 9% weekly, 5% annual ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- Recheck every win at 3 and 6 months. RevenueCat warns a win can turn net negative through cancels, refunds and chargebacks ([source](https://www.revenuecat.com/state-of-subscription-apps/)).

### Fix the product before the campaign

- HighGPT churned 80% against 30% monthly growth. Broken streaks and a hard data-entry flow drove it ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- If the top cancel reason is "not using it", fix the first week before the win-back.

## Part 8. The check

Mark each line pass or fail. Fix every fail and run it again.

1. Every leaver lands in 1 of the 4 groups.
2. The "quiet" line comes from how often a good user opens the app.
3. Failed billing gets fixed before any discount goes out.
4. The exit survey asks 1 question with no "other" option.
5. Each cancel reason maps to 1 offer.
6. Pause is offered before cancel.
7. The goodbye shows the name, the end date and a 1-tap restart.
8. Each group has a timeline with a channel per step.
9. Push goes only to opted-in users, at 1 to 2 marketing pushes a week.
10. Every message opens with the user's own number and has 1 action.
11. Deadlines in offers are real.
12. No offer asks the user to re-enter payment details.
13. Reactivation is tracked for 12 months and rechecked at 3 and 6 months.
14. Every number came from the user or carries a source.

## How to count

- Churned: access ended, by cancel or failed billing.
- Reactivated: churned, then paid again within 12 months.
- Saved: opened the cancel flow, then kept paying past the next renewal.
- Message: each push, email or in-app banner sent to 1 group at 1 time.

## Part 9. Output format

Return these 6 blocks, in order:

1. **The 4 groups** with the signal and the "quiet" line for this app.
2. **The billing fix:** steps and the number to watch.
3. **The cancel flow:** the survey question, its options and the offer per reason.
4. **The timeline:** a table of when, group, channel and message.
5. **The messages:** copy ready to paste for each step.
6. **The tracking plan:** the numbers from part 7, then 1 line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/win-back
