---
name: usage-flags
description: "Keep users with usage flags in PostHog. Find the aha action that predicts who stays and write a healthy user rule. Flag users who stop doing it, send the right push, email or offer and watch the cohort. Use it when your app has analytics and you want to catch churn before the cancel."
---

# Usage flags

Find the 1 action that predicts who stays. Flag users the day they stop doing it, and send 1 message that brings them back to it.

## Use this skill when

- You track events in PostHog and want to act on them.
- Paying users grow but revenue stalls.
- Users leave around the same day or week, and you don't know why.
- You send pushes or emails on a calendar and want them tied to behavior.
- You plan a win-back, a pause or a discount offer and need to know who gets it.

## How to apply it

1. List the events the app tracks. Add the missing ones (part 2).
2. Find the aha action with a retention breakdown (part 3).
3. Write the healthy user rule and the 4 usage states (part 4).
4. Build the flags in PostHog (part 5).
5. Map 1 message to each state change (part 6).
6. Build the weekly watch board with a holdout group (part 7).
7. Run the check (part 8). Return the plan in the output format (part 9).

Never invent a number, a result, a quote or a PostHog feature. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example. Every PostHog feature below links to the docs page it came from. Check the docs before you name a feature this file leaves out.

## Part 1. Why flag usage

Churn starts weeks before the cancel. Builders who missed the signal paid for it.

- Chris Raroque grew Amy to 100 paying users and $1K MRR, then found a serious retention problem ([source](https://x.com/raroque/status/2003160533860778360)).
- Nadia Zueva went viral in February and got heavy churn because the app wasn't ready to keep people ([source](https://x.com/nestymee/status/2107855278326886670)).
- Adam Lyttle sees users stay about 3 weeks before they churn. He prices his annual plan at 3x the weekly price from that pattern ([source](https://x.com/adamlyttleapps/status/2024827979541708939)).
- RevenueCat found that 55.4% of 3-day trials and 39.8% of 7-day trials get cancelled on day 0 ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- RevenueCat says retention breaks at commitment checkpoints. Nearly half of monthly subscribers and 3 in 4 yearly subscribers fail to renew once ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- Benji puts it as math: x% churn must be offset by x% growth, so cutting churn is growth ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).

A usage flag gives you the warning between the last good day and the cancel.

**When to wait.** Frederick James ignored early churn and fixed the top of the funnel first. He calls early B2C churn a noisy signal ([source](https://x.com/frederickjames/status/2072627105460875496)). With a small user count, fix onboarding first and come back to flags when weekly cohorts hold enough users to compare.

## Part 2. Track the right events

You need clean events before any flag works.

1. **Identify users.** PostHog cohorts and flag targeting by person need identified events ([cohorts](https://posthog.com/docs/data/cohorts), [feature flags](https://posthog.com/docs/feature-flags/creating-feature-flags)).
2. **Track each core action as 1 named event.** Example names: meal_logged, workout_done, export_created.
3. **Track the money events.** trial_started, subscription_started, trial_cancelled, subscription_cancelled, renewal.
4. **Track onboarding step by step.** 1 event per screen.
5. **Group events into actions.** A PostHog action merges related events or screen views into 1 named action. Actions apply to past events too ([actions](https://posthog.com/docs/data/actions)).
6. **Store plan facts as person properties.** Plan, trial end date and signup date. Use `$set` or `setPersonProperties` ([person properties](https://posthog.com/docs/product-analytics/person-properties)).

Builders who measured this way:

- Frederick James built a 13-step onboarding, measured it in PostHog and iterated to 85%+ completion ([source](https://x.com/frederickjames/status/2068346460563743050)).
- A senior engineer in one of his posts measured the onboarding funnel with anonymous analytics and reached almost 90% completion ([source](https://x.com/frederickjames/status/2101642058976862678)).

## Part 3. Find the aha action

The aha action is the action that new users who stay do early and users who leave skip.

### Step 1. List 5 to 10 candidates

Pick actions tied to the result users pay for. Examples: logged a first meal, finished a first workout, invited a friend, saved a first item.

- A calorie tracker helped a wrestling app's retention because people used it daily ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- Adam Lyttle aims to move users "from consuming mode to participation mode" in onboarding ([source](https://x.com/adamlyttleapps/status/2095303777125601448)). Candidates are things users do, not screens they view.

### Step 2. Make 1 cohort per candidate

In PostHog, build a cohort with the criterion "Completed event or action" for each candidate ([cohorts](https://posthog.com/docs/data/cohorts)). Use "Completed event or action multiple times" to test frequency, like 3 times.

### Step 3. Compare retention

Create a retention insight. Set the start event to signup or first app open and the return event to your core action or any active event ([retention](https://posthog.com/docs/product-analytics/retention)). Break it down by each candidate cohort. PostHog retention supports breakdowns by cohort.

Read week 4 or the week your users churn. The aha action shows the widest gap between users who did it and users who didn't.

### Step 4. Check frequency and timing

- A stickiness insight shows the number of days per period each user did an action. Click a bar and "Save as cohort" to keep those users ([stickiness](https://posthog.com/docs/product-analytics/stickiness)).
- A funnel shows the users who completed or dropped each step, and you can save them as a cohort ([funnels](https://posthog.com/docs/product-analytics/funnels)).
- To find events that correlate with conversion or drop-off, PostHog's funnel docs point you to PostHog AI ([funnels](https://posthog.com/docs/product-analytics/funnels)).
- Tim Gabe used PostHog to see that users open a therapy session summary a median of about 10 minutes after the recording ends ([source](https://www.youtube.com/watch?v=YA3QpYIKqNI)). Time your nudges to the gap your data shows.

### Step 5. Ask why

Chris Raroque ran 30 onboarding calls in 2 weeks and shipped 933 updates from them ([source](https://x.com/raroque/status/2120267991514337332)). Analytics shows where users drop. A call shows why. Talk to 5 users who did the aha action and 5 who didn't (example count).

### Step 6. Prove it

A correlation can mislead. Use a feature flag to push half of new users toward the aha action, then compare retention between the 2 groups. PostHog flags support rollout percentages and multivariate variants ([feature flags](https://posthog.com/docs/feature-flags/creating-feature-flags)).

## Part 4. Write the healthy user rule

### The formula

A healthy user did [aha action] at least [N] times in the last [window].

- Example: logged a meal on 3 of the last 7 days.
- Example: finished 1 workout in the last 7 days.

Pick the window from the rhythm of the need: daily, weekly or monthly. PostHog's lifecycle docs warn that a large resurrecting group can mean your interval doesn't match real use ([lifecycle](https://posthog.com/docs/product-analytics/lifecycle)).

### The 4 states

| State | Rule | PostHog lifecycle label |
|---|---|---|
| New | Signed up in this window, no aha yet | New |
| Healthy | Meets the rule | Returning |
| At risk | Met the rule last window, misses it now | Dormant |
| Back | Missed last window, meets the rule now | Resurrecting |

PostHog's lifecycle insight shows new, returning, resurrecting and dormant users per interval. Click a section to see the users and create a cohort from them ([lifecycle](https://posthog.com/docs/product-analytics/lifecycle)).

### Forgive a missed day

Tim Gabe calls it tolerance design: what the app does the day after a user misses a day ([source](https://www.youtube.com/watch?v=IKrLPhaFcp4)).

- Duolingo doubled streak freezes from 1 to 2 and daily active learners rose 0.38%.
- Alma offers a vacation mode that pauses up to 14 days.

Count a paused user as healthy for the length of the pause. Flag them when the pause ends.

## Part 5. Build the flags in PostHog

### Option A. A behavioral cohort

Build a dynamic cohort for "At risk": "Completed event or action" in the last 30 days and "Did not complete event or action" in the last 7 days (example windows). PostHog also offers the lifecycle criteria "Stopped doing an event" and "Started doing event again" ([cohorts](https://posthog.com/docs/data/cohorts)).

Know 3 limits from the cohorts docs:

1. Dynamic cohorts update once every 24 hours.
2. Dynamic cohorts with behavioral criteria can't target feature flags directly. Duplicate them as a static cohort first.
3. Cohorts used in destination filters must hold person property filters only. Behavioral filters make the destination error.

### Option B. A person property

Compute the state once a day on your server from your own event data. Write it to PostHog with `$set` as a person property like `usage_state = at_risk` ([person properties](https://posthog.com/docs/product-analytics/person-properties)). Person properties work in cohorts, feature flags, insights and filters. A cohort built from that property alone also works in destination filters ([cohorts](https://posthog.com/docs/data/cohorts)).

Use Option A to explore. Use Option B to send messages.

### Send the message

- **PostHog Workflows** automate messages on your PostHog data ([workflows](https://posthog.com/docs/workflows)). Triggers include event, webhook, schedule and batch triggers. A batch trigger can use a cohort as its audience filter ([workflow builder](https://posthog.com/docs/workflows/workflow-builder)).
- Workflow steps can send email, Slack, push, webhook or a CDP destination. Delays include "Fixed wait" and "Wait until condition". A "Conditional branch" splits by properties and a "Random branch" runs an A/B test ([workflow builder](https://posthog.com/docs/workflows/workflow-builder)).
- **Destinations** send events to other tools as they arrive. The webhook destination posts to any HTTP endpoint, like your push or email service. Failed calls get up to 3 retries ([destinations](https://posthog.com/docs/cdp/destinations)).

## Part 6. Send the right message

Send 1 message per state change. Each message brings the user back to the aha action in 1 tap.

| State change | Message | Channel | Timing |
|---|---|---|---|
| New, no aha after session 1 | Show the aha action with their own data | In-app | Next open |
| Healthy to at risk | Their last result plus 1 tap back to the aha | Push | The day the flag flips |
| At risk for a full window | Ask what got in the way. Offer a pause. | Email or in-app chat | 1 window after the flip |
| Trial user at risk | A recap of their use and the trial end date | Push and email | 2 days before the trial ends |
| Cancelled | 1 offer matched to the cancel reason | Push or in-app | 30 seconds after the cancel event |
| Back | Name the result they got today | In-app | Same session |

Sources behind the table:

- Nadia Zueva says people decide in the first session if they buy, renew or churn ([source](https://x.com/nestymee/status/2123396786731761708)).
- Mobbin notes that Duolingo reminds users 2 days before their trial ends. Mobbin matches offers to reasons: low use gets a pause, budget gets a discount ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- Frederick James waits 30 seconds after a sub_cancel or trial_cancel event, then sends a tasteful discount ([source](https://x.com/frederickjames/status/2114347402819690646)).
- He also sends offers 5 minutes and 4 days after a user closes the app without paying. He requires opt-in with disclosure and an in-app opt-out ([source](https://x.com/frederickjames/status/2114347402819690646)).

### Offers for flagged users

- **Pause.** For "not using it". Set a maximum length and a resume date.
- **Reverse trial.** For free users who skipped the paywall but use the app. RevenueCat reports a reverse trial raised freemium conversion from 0.4% to 4.5% ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Win-back.** For cancelled users. RevenueCat finds monthly churners come back at 20%, weekly at 9% and annual at 5% ([source](https://www.revenuecat.com/state-of-subscription-apps/)).

### Message rules

- Frederick James shipped an app with no notifications and saw retention double ([source](https://x.com/frederickjames/status/2068346460563743050)). Every flag message runs against a holdout group that gets none.
- RevenueCat says lifecycle marketing and push can't save a core product that fails to deliver ([source](https://www.revenuecat.com/state-of-subscription-apps/)). If the holdout matches the messaged group, fix the product.
- 1 message per state change, and 1 action per message.
- Use the user's own data in the message: their streak, their last log, their goal.

Before: We miss you! Come back and check out what's new.
After: Your 12-day streak ends tonight. Log 1 meal to keep it.

## Part 7. Watch the cohort

Build 1 dashboard and read it every Monday.

1. **Users per state.** Count new, healthy, at risk and back users each week.
2. **Flow between states.** The count of at-risk users who came back after the message.
3. **Holdout gap.** Retention of messaged users against the holdout, from the "Random branch".
4. **Aha rate.** The share of new users who hit the aha action in week 1.
5. **Renewal 1.** The share of first renewals that go through.
6. **Retention by cohort.** Group paying users by the month they first paid. Check who still pays at 1, 2 and 3 months.

Benchmarks from RevenueCat's 2026 report ([source](https://www.revenuecat.com/state-of-subscription-apps/)):

- Year-1 median retention: 28% for annual plans, 8% for monthly and about 1% for weekly.
- Retention jumps 18 to 30 points between the first and second renewal.
- "Not enough usage" causes 26 to 40% of cancels by category. Cost causes 25 to 45%.

RevenueCat also says to recheck winning cohorts at 3 and 6 months ([source](https://www.revenuecat.com/state-of-subscription-apps/)). A win today can turn net negative through later cancels and refunds.

## How to count

- An active user: a user who did any tracked core action in the window.
- The aha gap: week 4 retention of users who did the candidate minus users who didn't.
- At risk: met the healthy rule last window and misses it this window.
- Came back: an at-risk user who meets the rule again within 1 window of the message.
- Holdout gap: came-back rate of messaged users minus the came-back rate of the holdout.

## Part 8. The check

Mark each line pass or fail. Fix every fail and run the list again.

1. Users are identified and plan facts are person properties.
2. Each core action is 1 named event or action.
3. 5 to 10 aha candidates were compared in 1 retention breakdown.
4. The aha action was tested with a feature flag split, or the plan says it is untested.
5. The healthy user rule names the action, the count and the window.
6. The window matches the rhythm of the need.
7. A pause or missed day has a tolerance rule.
8. The flag that sends messages uses a person property, or a batch workflow with a cohort audience.
9. Each state change maps to 1 message with 1 action.
10. Every flag message runs against a holdout group.
11. The dashboard tracks states, flows, the holdout gap and renewal 1.
12. Winning cohorts get a recheck at 3 and 6 months.
13. Every PostHog feature named links to its docs page.
14. Every number came from the user or carries a source.

## Part 9. Output format

Return these 7 blocks, in this order:

1. **Event plan:** the events and actions to track, with the missing ones marked.
2. **Aha analysis:** the candidates, the retention gap for each and the pick. Write "not measured yet" when there is no data.
3. **Healthy user rule:** the formula filled in, plus the 4 states.
4. **PostHog build:** the cohorts, person properties, workflows or destinations, each with its docs link.
5. **Message map:** the table from part 6 with the user's copy.
6. **Watch board:** the 6 dashboard items, with current values or "not tracked yet".
7. **Test plan:** the holdout size and the date to read the result.

End with 1 line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/usage-flags
