# Definitions

Author: Jeremy Lasne, consumerlabs.app email list playbook, compiled 2026-11-24. Every number names its source and year.

Warm rate, the 4 tiers and revenue per subscriber: one meaning for every word in the email playbook.

Every email resource on consumerlabs uses these definitions. Apply them exactly. Do not invent new tiers or formulas.

## Contents

1. Warmth tiers
2. How to score one subscriber
3. No subscriber data? Estimate the tiers
4. Warm rate
5. Money math
6. The follow-up rule: "until they say stop"
7. The welcome rule
8. Metric definitions
9. Terms

## 1. Warmth tiers

Clicks and replies count more than opens. Apple Mail Privacy Protection fakes opens, so an open alone proves little.

- **Hot:** clicked, replied or bought in the last 30 days.
- **Warm:** opened in the last 30 days, or clicked in the last 31 to 60 days.
- **Cooling:** no click or reply for 61 to 90 days.
- **Cold:** no click or reply for 90+ days.

## 2. How to score one subscriber

Check the tiers in this order. Stop at the first tier that fits.

1. **Hot:** a click, reply or purchase in the last 30 days.
2. **Cold:** the last click or reply was more than 90 days ago.
3. **Cooling:** the last click or reply was 61 to 90 days ago.
4. **Warm:** an open in the last 30 days, or a click or reply 31 to 60 days ago.
5. **Anyone left** goes to Cooling. Example: joined 40 days ago, no click yet and no open in 30 days.

Clock rules:

- A purchase counts as a click.
- A reply counts as a click.
- Day 90 counts as Cooling. Day 91 and later counts as Cold. This keeps the tiers from overlapping.
- No click or reply ever? Count the days from the signup date.
- Cold comes before Warm on purpose. A machine can fake an open. A subscriber who "opens" every email but has not clicked or replied in 91+ days is Cold.

Most platforms do not track replies. Tag repliers by hand once a week. If the owner cannot, score on clicks and purchases only. Say so in the answer.

## 3. No subscriber data? Estimate the tiers

Real counts beat estimates. Ask the owner for 4 filtered counts from their platform first:

1. Clicked any email in the last 30 days (plus any repliers and buyers they know).
2. Opened any email in the last 30 days.
3. Last click 61 to 90 days ago (or joined 61 to 90 days ago with no click).
4. Last click more than 90 days ago (or joined more than 90 days ago with no click).

If the owner only has per-send stats, estimate and label every number `(estimate)`:

- **Hot (low end):** the highest unique click rate of any send in the last 30 days, times subscribers.
- **Hot (high end):** the sum of unique click rates of all sends in the last 30 days, times subscribers. Cap it at the open count of the latest send.
- **Hot estimate:** the midpoint of the low end and the high end.
- **Warm estimate:** the average open rate of sends in the last 30 days times subscribers. Then subtract the hot estimate.
- **Cooling + Cold:** everyone else. Report them as one group until the owner pulls count 4.

Tell the owner the warm estimate runs high. Apple opens push it up. Replace the estimate with real counts at the next Weekly Warmth Loop.

## 4. Warm rate

**Warm rate** = (hot + warm) / total subscribers. This is the headline health number.

- Total subscribers = active subscribers today, quiet lane included.
- Leave out unsubscribed, bounced and complained addresses.

Worked example (made-up numbers): 10,000 subscribers. 1,800 hot and 3,200 warm. Warm rate = (1,800 + 3,200) / 10,000 = 50%.

## 5. Money math

### Core formulas

- **Revenue per subscriber (RPS)** = revenue in a month / subscribers that month.
- **Sponsor value per send** = subscribers x open rate x CPM per 1,000 opens / 1,000.
- Other sponsors price per 1,000 subscribers instead: subscribers x CPM / 1,000.
- **Lifetime value** = RPS x average months a subscriber stays.

### Pack formulas built on the core

- **Sponsor value per send, per click deals** = subscribers x click rate x CPC.
- **Average months a subscriber stays (estimate)** = 1 / monthly loss rate.
- **Monthly loss rate** = (unsubscribes + complaints + hard bounces in a month) / subscribers.
- **Open gap, dollars a month** = (target open rate - current open rate) x subscribers x CPM per 1,000 opens / 1,000 x sends a month.
- **Click gap, dollars a month** = (target click rate - current click rate) x subscribers x CPC x sends a month.
- **Value of one warm subscriber a month** = monthly revenue / (hot + warm). This assumes cooling and cold readers earn close to $0. Say so each time.
- **Cost per engaged subscriber** = total acquisition cost / engaged subscribers. This is SparkLoop's formula. Engaged = hot or warm 30 days after signup.

### Pick the right CPM

Use the first one that exists:

1. The owner's real sponsor deals.
2. The pay basis a sponsor or network states. Paved and Letterhead price per 1,000 subscribers. beehiiv's Ad Network pays per 1,000 verified unique opens. Kit pays per click.
3. A benchmark from the Benchmarks resource, labeled with source and year.

### Worked examples (made-up list, real formulas)

Say the list has 10,000 subscribers, a 40% open rate and a 2% click rate. It sends 4 issues a month.

- Per 1,000 opens at $25: 10,000 x 0.40 x 25 / 1,000 = $100 per send.
- Per 1,000 subscribers at $23.01 (Paved niche average, 2026): 10,000 x 23.01 / 1,000 = $230.10 per send.
- Per click at $1.30 (Kit average CPC, 2026): 10,000 x 0.02 x 1.30 = $260 per send.
- RPS: $2,000 revenue in a month / 10,000 = $0.20 a month.
- Loss rate: 200 lost in a month / 10,000 = 2%. Average stay = 1 / 0.02 = 50 months.
- Lifetime value: $0.20 x 50 = $10 per subscriber.
- Open gap: target 41.24% (beehiiv average, 2025 data) vs 30% today. (0.4124 - 0.30) x 10,000 x 25 / 1,000 x 4 = $112.40 a month.

## 6. The follow-up rule: "until they say stop"

- Cooling and cold people get the Cooling Recovery sequence: 3 emails over 10 days (day 0, day 4 and day 10). Each email has one action: a "keep me in" click or a reply.
- No response? They move to the **quiet lane**: 1 best-of email a month, with one "keep me in" link. They stay in the quiet lane until they click (back to warm) or say stop.
- "Stop" means one of 3 things: an unsubscribe, a reply asking to stop or a click on "I'm out".
- Guardrail: keep spam complaints under 0.1% (Google's advice). If the quiet lane pushes complaints up, pause it and tell the owner.

How to run it:

- Wait 7 days after email 3. Anyone with no click or reply by then moves to the quiet lane.
- During the 10 days of recovery, send them only the recovery emails.
- Remove anyone who says stop within 2 days. Google and Yahoo require unsubscribes to be honored within 2 days.
- Remove hard bounces at once.
- The "I'm out" link sits in the footer. It can be the unsubscribe link with that label.
- The Outreach and follow-ups guide holds the full method.

## 7. The welcome rule

- Email 1 goes out within 5 minutes of signup. It asks for one action: reply with one word, or click one link to confirm.
- Every later email also asks for one action only.

The Automations guide holds the full welcome flow.

## 8. Metric definitions

Use delivered emails as the base when the owner has that number. Use sent emails when they do not, and say which one you used.

| Metric | Formula |
|---|---|
| Open rate | unique opens / delivered |
| Click rate | unique clicks / delivered |
| Click-to-open rate (CTOR) | unique clicks / unique opens |
| Reply rate | replies / delivered |
| Unsubscribe rate | unsubscribes / delivered |
| Complaint rate | spam complaints / delivered |
| Bounce rate | bounces / sent |

## 9. Terms

- **One action:** the one thing an email asks the reader to do. Click one link, reply or buy. Exit links in the footer do not count.
- **Main list:** everyone who is hot, warm or cooling and not in Cooling Recovery or the quiet lane.
- **Quiet lane:** the monthly best-of list for people who did not answer Cooling Recovery.
- **Monthly list:** readers who chose one email a month on the preference page. They get the same monthly email as the quiet lane. They chose it, so they are not cold.
- **Keep me in link:** a link that tags the clicker and moves them back to the main list.
- **Intent:** a buying signal in the last 90 days. That means a purchase or a click on an offer link. A reply that asks about something the owner sells counts too.
- **The owner:** the person who runs the newsletter. Only the owner presses send.
