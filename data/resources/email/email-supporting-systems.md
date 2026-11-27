---
title: "Supporting Systems"
category: email
kind: guide
group: "The email list method"
order: 8
one: "Keep your mail in the inbox and your list warm, so sponsor revenue keeps compounding."
description: "Keep revenue compounding: meet the Gmail, Yahoo and Outlook sender rules, clear bounces and complaints, and review your list weekly, monthly and quarterly."
---
Mail that misses the inbox pays $0. Validity found 1 in 8 marketing emails landed in spam or went missing in 2025 ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). This chapter covers the plumbing that keeps your mail in front of readers so your sponsor revenue keeps compounding.

## Why it pays

The big inboxes now enforce rules. Gmail has required bulk senders to authenticate their mail since February 2024 ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)). A bulk sender sends close to 5,000 or more messages to personal Gmail accounts in 24 hours ([Google, 2024](https://support.google.com/a/answer/14229414)). Yahoo enforces the same rules ([Yahoo, 2024](https://senders.yahooinc.com/best-practices/)). Outlook added matching rules for senders of 5,000+ emails a day in May 2025 ([Microsoft, 2025](https://techcommunity.microsoft.com/blog/microsoft-defender-for-office-365-blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)). Gmail began rejecting mail that breaks the rules in November 2025 ([Google, 2025](https://support.google.com/a/answer/14229414)). Rejected mail earns $0.

Placement still varies by inbox. Gmail placed 89.8% of tested mail in the inbox in 2025 ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Microsoft placed only 77.4% in the inbox ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Every reader you move from Junk to the inbox is one more person who can click a sponsor link.

Complaints cost the most. Validity reports that mailbox providers lean heavily on spam complaint rates when they decide where your mail lands ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). The average complaint rate was 0.06% in 2025 ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Google wants you under 0.1% and never at 0.3% ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)).

Old addresses go bad. Yahoo closes accounts after 12 months of no use and Gmail after 24 months ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Each dead address turns into a bounce, and bounces drag down the reputation that gets your sponsor email seen.

Small leaks add up. A Validity math example shows a list sending 2 emails a week losing half its readers in under a year ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). Each send in that example loses 0.3% to opt-outs and 0.1% each to complaints and hard bounces ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). That is why the weekly check matters: you catch a leak while it is still small.

Bought lists break the rules. Yahoo tells senders to never buy mailing lists ([Yahoo, 2024](https://senders.yahooinc.com/best-practices/)). Google tells senders to make sure every recipient opted in ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)). Every person on a bought list never asked for you, so each send risks the 0.3% line where Gmail stops helping you.

> Boring numbers guard the fun ones. Check them every week.

## Do this

1. **Authenticate your domain.** SPF, DKIM and DMARC are 3 records that prove your mail comes from you. Set them up in your sending tool. Google accepts DMARC at p=none to start ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)). Validity advises p=quarantine or p=reject ([Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf)). If you are still picking a sending tool, we recommend [MailCheap](https://mailcheap.ai/?via=jeremy) (affiliate link).
2. **Turn on one-click unsubscribe.** Gmail and Yahoo require a one-click unsubscribe header plus a visible link in the email ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)). Honor each request within 2 days ([Google, 2024](https://support.google.com/a/answer/14229414)). An unsubscribe costs you one reader, while a spam report counts against every send you make after it.
3. **Watch your complaint rate every send.** Keep it under 0.1% and never let it reach 0.3% ([Google, 2024](https://support.google.com/a/answer/81126?hl=en)). Gmail shows your rate in Postmaster Tools, so check it after each send. If a send spikes complaints, pause the segment that caused it and find out why before the next send. Cross 0.3% and Gmail needs 7 straight days below it before it helps you again ([Google, 2024](https://support.google.com/a/answer/14229414)).
4. **Remove hard bounces the same day.** A hard bounce is an address that no longer exists. Microsoft tells big senders to remove invalid addresses on a regular basis ([Microsoft, 2025](https://techcommunity.microsoft.com/blog/microsoft-defender-for-office-365-blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)). Treat the 1.48% average beehiiv bounce rate from 2025 as your ceiling and dig in the day you pass it ([beehiiv, 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026)).
5. **Grow only with people who asked.** Never buy, rent or scrape a list. Every address should come from a form the person filled in themselves with no pre-checked box ([Yahoo, 2024](https://senders.yahooinc.com/best-practices/)).
6. **Run the review rhythm.** Put 3 checks on your calendar and keep them.
   - **Weekly:** Look at the last send. Check complaints, bounces and clicks against the table below. Fix any number past its line before the next send.
   - **Monthly:** Look at the trend. Compare warm rate and revenue per subscriber with last month. Send every reader who slipped into cooling through the Cooling Recovery.
   - **Quarterly:** Look at the big picture. Run a list audit and check that your DNS records still pass. Then reset your sponsor rates and your goals for the next 90 days using the new warm rate.

## Numbers to watch

| Metric | Healthy range or target | Source |
|---|---|---|
| Spam complaint rate | Under 0.1% and never 0.3% | [Google, 2024](https://support.google.com/a/answer/81126?hl=en) |
| Average complaint rate | 0.06% in 2025 | [Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf) |
| Unsubscribe handling | Within 2 days | [Google, 2024](https://support.google.com/a/answer/14229414) |
| Bounce rate | Under 1.48%, the 2025 beehiiv average | [beehiiv, 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026) |
| Delivery rate | 98.90% average in 2025 | [beehiiv, 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026) |
| Inbox placement | 87.2% global average in 2025 | [Validity, 2026](https://www.validity.com/wp-content/uploads/2026/03/2026-Benchmark-Report.pdf) |
| Unsubscribe rate | 0.22% median per campaign | [MailerLite, 2025](https://www.mailerlite.com/blog/compare-your-email-performance-metrics-industry-benchmarks) |
| Click rate | 3.23% average in 2025 | [beehiiv, 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026) |
| Open rate | 41.24% average in 2025, read next to clicks | [beehiiv, 2026](https://www.beehiiv.com/blog/the-state-of-newsletters-2026) |
| Warm rate | Up month over month | Your list audit |

Read the open row last. Apple's machine opens lift it for every sender, so clicks and complaints tell you more about where your mail lands.
