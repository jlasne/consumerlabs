---
name: push-notifications
description: "Plan push notifications that earn their place: what to send, when and how often, the permission ask with a pre-prompt, streaks and widgets, push copy and what to measure against a no-push group. Use it when you add pushes to an app, fix a low opt-in rate or see pushes sent with no lift in retention."
---

# Push notifications

Send fewer pushes, each tied to something the user did or asked for. Ask for permission after the first win. Prove every push against a group that gets none.

## Use this skill when

- You add push notifications to a new app.
- Your opt-in rate is low or users turn pushes off.
- You send pushes and retention does not move.
- You plan streak reminders, trial reminders or a widget.

This skill covers pushes to people who still use the app. For users who stopped or cancelled, use the win-back skill. For the onboarding answers that feed push copy, use the user-personalization skill.

## How to apply it

1. Ask the user for 5 things: the app and its core action, how often a good user does it, the current pushes, the opt-in rate and day 7 and day 30 retention.
2. Set up a no-push group before anything else (part 1).
3. Pick the push types that fit the app (part 2).
4. Plan the permission ask and its pre-prompt (part 3).
5. Set caps and timing (part 4).
6. Add tolerance to streaks and decide on a widget (part 5).
7. Write the copy (part 6) and the tracking plan (part 7).
8. Run the check (part 8) and return the output format (part 9).

Never invent a number, a result, a builder or a quote. Use the user's numbers or a number from this file with its source. Label any made-up number as an example.

## Part 1. Start with a no-push group

The first question is whether pushes help this app at all.

- **One builder doubled retention with zero pushes.** Frederick James shipped his app with no notifications: "this 2x'd my retention" ([source](https://x.com/frederickjames/status/2068346460563743050)). He did not share the app type or how he measured, so test it in your own app.
- **Pushes cannot fix the product.** RevenueCat writes that lifecycle marketing and push cannot save a core product that does not deliver results ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Check paying-user retention first.** Chris Raroque grew Amy to 100 paying users ($1K MRR) before he found "a serious problem (retention)" ([source](https://x.com/raroque/status/2003160533860778360)).
- **A spike exposes the gap.** Nadia's app went viral in February and "got crazy churn because the app wasn't ready to retain people" ([source](https://x.com/nestymee/status/2107855278326886670)).

### How to run it

1. Split new users at random into 2 groups: pushes on and pushes off.
2. Keep the off group running for good, at a share you can afford (example: 10% of new users).
3. Compare day 7 and day 30 retention, then revenue per user.
4. Keep a push type only when the on group beats the off group.

## Part 2. What to send

Send 4 types at most. Each one answers a moment the user created.

| Type | Trigger | Example (example copy) | Proof |
|---|---|---|---|
| Action reminder | The user's own routine or last action | "Log lunch. You logged 3 meals yesterday." | Wrestle AI ties pushes to actions like "track calories again" and "go on a run", modeled on Duolingo ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)) |
| Trial reminder | Trial end date | "Your trial ends Friday. Here is what you logged." | Duolingo reminds you 2 days before the trial ends ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)) |
| Unfinished step | Closed the app before paying or finishing onboarding | "Your plan is saved. Pick up at step 4." | Frederick James sends a follow-up 5 minutes after close, then another 4 days later ([source](https://x.com/frederickjames/status/2114347402819690646)) |
| Result ready | A recap, a score or a reply is ready | "Your week: 4 runs, 14 km." | Method, no sourced number |

### Rules

- **Tie each push to an action.** If the user did nothing to cause it, it is a marketing push and falls under the marketing cap (part 4).
- **Let users pick the trial reminder day.** RevenueCat says it signals you will not surprise them with a charge, and it gives them time to see value ([source](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Anchor reminders to a routine they have.** Tim Gabe points to habit research from University College London. Habits took 18 to 254 days to form. Fewer than half had formed by day 84 ([source](https://www.youtube.com/watch?v=IKrLPhaFcp4)).
- **Ease off as the habit forms.** The same talk warns that a product that turns pushy after the first month kills the habit before it forms ([source](https://www.youtube.com/watch?v=IKrLPhaFcp4)).
- **Build a daily reason to open.** Wrestle AI added a calorie tracker that people used daily, and it helped retention ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

## Part 3. The permission ask

On iOS the system dialog appears once. A user who taps "Don't Allow" has to go to Settings to change it. Android 13 and later also ask at runtime. So you spend the system dialog only on users who already said yes to you.

### The order

1. Wait for the first win: the first plan built, the first log saved, the first result seen.
2. Show your own pre-prompt screen. Say what you will send, how often and why it helps them.
3. Give 2 buttons: "Yes, remind me" and "Not now".
4. Show the system dialog only after "Yes, remind me".
5. On "Not now", ask again after the next win. Stop after 2 more tries (rule of thumb).

### Pre-prompt rules

- Name the push they will get, with its time: "1 reminder at 7 pm on run days."
- Let them pick the time on the same screen.
- Use their goal from onboarding: "We'll keep you on track for your 5 km."
- Say how to turn it off: "Change it any time in Settings."

Before: "Allow notifications to get the most out of the app!"
After: "Want 1 reminder on run days? We send it at 7 pm, and you can change the time." (example)

### Store rules to respect

- Marketing pushes need opt-in. Frederick James cites Apple's line as 1 to 2 marketing pushes a week with opt-in and disclosure ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Automated follow-ups need an opt-out inside the app ([source](https://x.com/frederickjames/status/2114347402819690646)).
- Live Activities are not for marketing, discounts or timed offers ([source](https://x.com/frederickjames/status/2114347402819690646)).

## Part 4. How often and when

### Caps

- **Product pushes:** 1 a day at most, and only on days the user has not done the action yet (house rule).
- **Marketing pushes:** 1 to 2 a week at most, opted in ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **Total:** if 2 pushes compete on 1 day, send the one tied to the user's own action.

### Timing

- Send at the time the user picked. With no pick, use the local hour they open the app most.
- Skip the reminder when the user already did the action that day.
- Send the trial reminder at least 2 days before the charge, as Duolingo does ([Mobbin](https://www.youtube.com/watch?v=MQOfPYSYr70)).
- Send the unfinished-step follow-up 5 minutes after close, then once more 4 days later ([source](https://x.com/frederickjames/status/2114347402819690646)).

### Back-off rule

- After 5 ignored pushes in a row, drop to 1 a week (example threshold).
- After 2 more weeks with no open, stop and hand the user to the win-back skill.

## Part 5. Streaks and widgets

A streak gives the reminder a reason. A broken streak gives the user a reason to leave.

### Streak rules

- **Forgive a missed day.** Duolingo raised daily active learners by 0.38% when it doubled streak freezes from 1 to 2. Alma's vacation mode pauses the goal for up to 14 days ([Tim Gabe](https://www.youtube.com/watch?v=IKrLPhaFcp4)).
- **Design the day after a miss.** Tim Gabe defines tolerance design as what the app does the day after a user misses, not the day they show up ([source](https://www.youtube.com/watch?v=IKrLPhaFcp4)).
- **Make streaks reliable.** HighGPT had streaks that broke among other flaws. It churned 80% against 30% monthly growth ([Benji](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- **Send 1 streak push a day at most**, before the user's usual time. Mention the freeze they have left.

Before: "Don't lose your streak!!!"
After: "Day 12. 1 run keeps it going. You have 1 freeze left." (example)

### Widgets

- **Users ask for them.** HabitKit's users asked for widgets and iCloud sync. That request turned 1 Flutter codebase into 3: Flutter, Swift and Kotlin ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps/)).
- **Budget the build.** A widget can mean native code on each platform, as HabitKit found.
- **Show 1 thing:** today's task or the streak count, readable without a tap.

### Optional game layer

Gotcha 2.0 added an optional zoo park that grows as users repeat the core action. Jurre shared no result ([source](https://x.com/jurree/status/2101256207746957451)). Keep it optional and test it on a subset first.

## Part 6. Push copy

### The rules

- **1 push, 1 action.** The tap opens the exact screen for that action.
- **Lead with the user's number:** their streak, their last log, their goal.
- **Use their goal and name** from onboarding answers.
- **Keep it to 1 line of 90 characters or fewer** (house rule). The point goes in the first 5 words.
- **Describe the result, never guilt.** Skip "You forgot" and "We miss you".
- **Cut hype:** no all caps, no "!!!", no emoji at the start of a line.

### Before and after

Before: "Hey! It's been a while. Come back and check out what's new!"
After: "Your 5 km plan: week 3 starts today. 20 minutes." (example)

Before: "Don't forget to log your meals today!"
After: "400 kcal left today. Log lunch to stay on plan." (example)

Before: "Special offer for you!!!"
After: "Your trial ends Friday. 14 meals logged so far." (example)

## Part 7. What to measure

### Tag every push

The Wrestle AI team said they do not track which notification gets users to click ([source](https://www.youtube.com/watch?v=7yLgHeYeQAE)). Give every push an ID and log it on send, on open and on the action it asks for.

### The numbers

| Number | How to read it |
|---|---|
| Opt-in rate | Users who allowed pushes divided by users who saw the system dialog |
| Pre-prompt yes rate | Users who tapped "Yes" divided by users who saw your pre-prompt |
| Open rate per push ID | Opens divided by delivered |
| Action rate per push ID | Users who did the asked action within 1 hour divided by delivered |
| Turn-off rate | Users who disabled pushes that week divided by opted-in users |
| Retention vs the no-push group | Day 7 and day 30, the number that decides |

### What good looks like

- The push group retains better than the no-push group at day 30.
- Each push ID has an action rate you can rank. Cut the bottom one each month.
- The proof here holds no sourced benchmark for push open rates. Judge against your own no-push group and your own past months.

### Watch the renewal moments

RevenueCat finds retention breaks at commitment points like the first renewal, not gradually ([source](https://www.revenuecat.com/state-of-subscription-apps/)). Check push results again around each renewal date.

## Part 8. The check

Mark each line pass or fail. Fix every fail and run it again.

1. A no-push group exists and stays on.
2. Each push type answers an action or a request from the user.
3. There are 4 push types or fewer.
4. The permission ask comes after the first win.
5. A pre-prompt with 2 buttons comes before the system dialog.
6. Users can pick the reminder time.
7. Product pushes stay at 1 a day or fewer.
8. Marketing pushes stay at 1 to 2 a week, opted in with an opt-out in the app.
9. A trial reminder goes out at least 2 days before the charge.
10. Streaks forgive at least 1 missed day.
11. Every push opens the exact screen for its action.
12. Every push has an ID logged on send, open and action.
13. A back-off rule stops pushes to users who ignore them.
14. Every number came from the user or carries a source.

## How to count

- Push types: each distinct trigger. 1 trigger with 3 copy versions is 1 type.
- Product push: tied to the user's own action or request. Everything else is marketing.
- Characters: every letter, space and mark in the push.
- Ignored push: delivered and not opened within 24 hours.

## Part 9. Output format

Return these 6 blocks, in order:

1. **The no-push test:** group split, length and the number that decides.
2. **The push plan:** a table of type, trigger, time, cap and push ID.
3. **The permission ask:** the moment, the pre-prompt copy and the 2 buttons.
4. **Streak and widget notes**, if the app has a daily action.
5. **Copy:** 2 versions per push type, each with its character count in brackets.
6. **The tracking plan:** the numbers from part 7, then 1 line: "Check: passed X of 14."

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/push-notifications
