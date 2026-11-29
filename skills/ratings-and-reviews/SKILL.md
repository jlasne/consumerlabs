---
name: ratings-and-reviews
description: "Raise your App Store and Google Play rating. Ask at the win moment with the native prompt, stay inside Apple's and Google's limits, reply to every review and turn bad reviews into fixes. Built from what app builders shared and from the official Apple and Google docs. Use it to set up rating asks in a new app or to lift a rating that sits low."
---

# Ratings and reviews

Ask for a rating right after the user wins, with the native prompt only. Then answer every review and fix what the bad ones name.

This skill covers how you earn ratings and handle reviews. For the store page itself, use the app-store-page skill. For support chat, use the in-app-chat-support skill.

## Use this skill when

- You add a rating ask to a new app.
- Your rating sits low or your rating count grows slowly.
- You pick the moment and the screen where the app asks.
- You reply to bad reviews and want a template.
- You want to turn reviews into a list of fixes.

## How to apply it

1. Ask for 6 facts: the app, both store ratings and counts, and the current ask. Add weekly active users, the last 20 reviews and the main user win.
2. Explain why ratings matter for this app (part 1).
3. Set the rules from Apple and Google (part 2). Never break them.
4. Pick the win moment and the conditions before the ask (part 3).
5. Plan the screen before the prompt (part 4).
6. Add the other places to ask (part 5).
7. Write the reply templates (part 6).
8. Build the fix list from bad reviews (part 7).
9. Set what to measure (part 8). Run the check (part 9).
10. Return the plan in the output format (part 10).

Never invent a number, a review, a rating or a builder. Use the owner's numbers, or a number from this file with its source. Label any made-up number as an example. Write every line with the copywriting-rules skill.

## Part 1. Why ratings matter

- Ratings are social proof that Apple and Google weigh heavily in ranking. Poor reviews cut downloads even at a good rank ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- More reviews feed a cycle: more downloads, more ranking data, then more downloads ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Habit Kit holds over 7,400 iOS ratings at 4.8 and over 10,000 Google Play ratings at 4.6. It built them over years. They now guard it against newer apps ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Habit Kit worked on keywords, screenshots and reviews from launch. It reached the UK and Germany top 10 after about 6 months ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Frederick James ranks store page work in this order: screenshots, reviews, name and subtitle, then icon ([source](https://x.com/_frederickjames/status/2076351086043033841)). Reviews come 2nd.
- Google Play weighs its public rating toward recent ratings, so your fixes show up in the score ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/138230)).
- Apple's summary rating is set per territory. You can reset it with a new version, but Apple says to use this sparingly. Written reviews stay ([Apple](https://developer.apple.com/app-store/ratings-and-reviews/)).

What this means: the rating is a growth lever that compounds. Start the ask in version 1.

## Part 2. The rules of the native prompt

Check these against the linked docs before you ship. Apple and Google change them without notice.

### Apple (iOS)

- Use Apple's API to ask: `requestReview` in StoreKit or SwiftUI. Guideline 5.6.1 says Apple will disallow custom review prompts ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- The system shows the prompt to a user at most 3 times in a 365-day period ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)).
- A call can show nothing. Users can turn off review requests on their device ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)).
- Ask when the user is done with a task. Apple's example is the end of a sequence they complete with success ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)).
- Skip the ask at launch, even on later launches ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)).
- Skip the prompt as the result of a tap. For a "Rate us" button, link to your App Store page with `?action=write-review` at the end of the URL ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)).
- Guideline 3.2.2 bans forcing a rating or review before a user can reach any feature or content ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- Apple can expel you from the Developer Program for paid, incentivized, filtered or fake reviews ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).

### Google (Android)

- Use the Play In-App Review API. The user rates 1 to 5 stars and can add a comment without leaving the app ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- Google enforces a time-bound quota. A 2nd call in a short period, such as under a month, might show nothing ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- Google keeps the exact quota private and can change it without notice ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- Ask after the user has seen enough of the app to give useful feedback ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- Ask zero questions before or while the card shows. Google names "Do you like the app?" and "Would you rate this app 5 stars" as banned ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- Show the card as it is. No overlay, no change to size or opacity, no code that removes it ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- No button that triggers the API. Send a "Rate us" button to the Play Store page instead ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).

### Builder rules that match

- Frederick James lists rewards for positive App Store reviews as never allowed. He lists fake testimonials as banned too ([source](https://x.com/frederickjames/status/2114347402819690646)).
- He flags review requests during onboarding as a risky tactic that can cause rejection ([source](https://x.com/frederickjames/status/2086419927548809285)).

## Part 3. When to ask: the win moment

The best ask comes right after the user gets what they came for.

### Name the win

Write 1 sentence: "The user has ___." Pick the moment that matches your app's promise.

Examples of win moments (examples, not data):

- Habit app: the first habit marked done, or a 7-day streak.
- Fitness app: the end of a workout, on the summary screen.
- Photo app: the first export or share.
- Language app: a finished lesson with a correct answer streak.
- Budget app: the first month closed under budget.
- Game: a level cleared on the first try.

Apple names the same type of moment: right after a user completes an action, a level or a task ([Apple](https://developer.apple.com/app-store/ratings-and-reviews/)).

### Show the win first

- A win needs a success state. Wyatt Feaster warns that an action with no feedback leaves users unsure it worked ([source](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Build a short success screen: what they did, the number and what comes next.
- The ask sits on that screen, after a pause of a few seconds.

### Gate the ask

Apple's sample code delays the prompt with 3 conditions ([Apple](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews)):

1. No prompt yet for the current app version.
2. The user completed the task at least 4 times. Apple calls this number arbitrary, so pick yours.
3. The user stays on the success screen for a few seconds.

Add your own:

- Skip the ask in the first session.
- Skip it right after an error or a crash. Skip it while a payment fails or a support ticket stays open.
- Wait after a dismissal before you try again.
- On Android, space calls by at least a month to stay clear of the quota.

### Onboarding asks

- Frederick James asked for a rating during onboarding while he tweaked a minimal paywall to 3 to 4% conversion ([source](https://x.com/frederickjames/status/2068346460563743050)).
- Both changed at once, so the credit is shared. He also calls onboarding review requests a rejection risk ([source](https://x.com/frederickjames/status/2086419927548809285)).
- Default: ask after a real win. Test an onboarding ask only if your app delivers its win inside onboarding.

Adrian Partain's app growth iceberg puts "asking for ratings" on level 2, which most apps do. "A rating prompt after a win" sits on level 3, where fewer apps play (Adrian Partain, 2026).

## Part 4. The screen before the prompt

A pre-prompt is any screen your app shows right before the native prompt. Keep it within the rules.

### Allowed

- A success screen that shows the win (part 3). It asks nothing.
- A line of social proof on that screen, such as "You've logged 30 workouts." It uses the user's own numbers.

### Banned or risky

- "Do you like the app?" before the prompt. Google bans it by name ([Android Developers](https://developer.android.com/guide/playcore/in-app-review)).
- A screen that sends happy users to the store and unhappy users to a form. Apple lists filtered feedback as review manipulation ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- Your own star picker in place of the native prompt. Apple disallows custom review prompts ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- A reward, a discount or a free feature in return for a rating.

### Feedback still has a place

Give every user a path to tell you what's wrong, separate from the rating ask.

- A "Send feedback" row in Settings, open at all times.
- A support chat or email link on error screens.
- A 1-question survey after a cancel. Mobbin found 70% of apps do nothing with exit survey answers ([source](https://www.youtube.com/watch?v=MQOfPYSYr70)). Read yours weekly.

## Part 5. Other places to ask

- **After a solved support ticket.** Frederick James uses in-app support to ask happy customers for reviews ([source](https://x.com/frederickjames/status/2114347402819690646)). Ask once, after the user confirms the fix works.
- **A "Rate us" row in Settings.** Link to the store page: `?action=write-review` on iOS and the Play Store page on Android.
- **On loading screens.** @carlmonkft calls the loading screen the ideal spot to show reviews and social proof (@carlmonkft, 2026). Show real reviews there. Keep the ask out.
- **In the store screenshots.** App Masters tests a social proof screenshot with your average rating, 5 stars and small badges ([App Masters, 2026](https://www.youtube.com/watch?v=4RpS1BMJEaw)). Use only real numbers.

## Part 6. Reply to reviews

### Why reply

- Adrian (adi) says bad ratings stay short term when you listen and respond to users ([source](https://x.com/adrianabelarde/status/2118372331500474571)). He shared no numbers.
- On iOS, the reviewer gets a notice and can update their review. You can edit your reply at any time ([Apple](https://developer.apple.com/app-store/ratings-and-reviews/)).
- On Google Play, the user gets a push and an email when you reply. Users can update their rating at any time ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/138230)).

### Rules for each reply

- Reply to every review of 3 stars or fewer. Reply to 5-star reviews that name a feature.
- Name the exact issue in the user's words.
- Say what you fixed, or what you'll ship and when.
- Sign with a first name.
- Each reply is new. A pasted reply reads like a bot.
- Stay on the user's comment. Apple bans personal information, spam and marketing in replies ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)). Google says replies stay clear and truthful, with no promotion ([Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/138230)).
- Never argue in public.
- When you ship the fix, reply again: "Fixed in version 2.4. Can you try it?"

### Before and after

Review: "Crashes every time I export a video. 1 star."

Before: We're sorry for any inconvenience. Please contact support.
After: The export crash on iPhone 12 is fixed in version 2.4, out today. Update and try again. Still stuck? Email me at sam@app.com. Sam

Review: "Too expensive for what it does."

Before: Thank you for your feedback! We value all our users.
After: Fair point. The free plan keeps 3 habits with no limit on days. The paid plan adds stats and reminders. Tell me which feature you'd pay for. Sam

The names, version and email above are examples.

## Part 7. Turn bad reviews into fixes

### Build the fix list

1. Export the last 90 days of reviews of 3 stars or fewer from both stores.
2. Tag each one with 1 reason: crash, bug, price, missing feature, confusing, ads, other.
3. Count each tag. Sort from most to least.
4. Fix the top tag first. Ship it, then reply to each review behind it.
5. Repeat every 2 weeks.

### What counts as a signal

- Starter Story Build calls 20 people asking for the same feature a strong signal. Whole features got built from review patterns ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Read competitor reviews too. Frederick James reads reviews to find pain points ([source](https://x.com/frederickjames/status/2068346460563743050)). Their top complaint can become your main promise.
- Read refund and cancel requests next to reviews. George Lampropoulos calls the people who ask for refunds the ones with the most valuable feedback. He would pay a $30 refund to cut churn by a possible 10% ([source](https://x.com/GeorgeLampro20/status/2123728017084371126)).
- Work backward from your 5-star reviews too. RevenueCat's founder letter says to find the results users praise and build the product loop around them ([RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps/)).

### A bad version

When 1 release brings a wave of 1-star reviews:

1. Ship the fix first.
2. Reply to each review with the fixed version number.
3. On iOS, consider a summary rating reset with the next version. Use it sparingly, as Apple says ([Apple](https://developer.apple.com/app-store/ratings-and-reviews/)).

## Part 8. What to measure

Track these weekly, per store:

- Average rating (all time and last 30 days).
- New ratings per week.
- Ratings per 1,000 weekly active users.
- Share of new ratings at 4 or 5 stars.
- Reply rate on reviews of 3 stars or fewer.
- Updated reviews after a reply.
- Top 3 complaint tags and their counts.
- Prompt calls logged by your app, next to new ratings in App Store Connect and Play Console.

What "good" looks like: the proof holds 1 benchmark, Habit Kit at 4.8 on iOS and 4.6 on Google Play ([Starter Story Build, 2026](https://www.youtube.com/watch?v=I2GG0lyb_RI)). Set your own baseline in week 1. Then aim to raise new ratings per week and the 4 and 5 star share.

### How to count

- Ratings per 1,000 weekly active users: new ratings in the week / weekly active users x 1,000.
- 4 and 5 star share: new 4 and 5 star ratings / all new ratings, for the same week.
- Reply rate: reviews of 3 stars or fewer with a reply / all reviews of 3 stars or fewer.
- A prompt call counts once per call, shown or not. Neither store promises the prompt shows.

### Test the timing

Change 1 thing per test: the win moment, the number of wins before the ask or the wait after a dismissal. Compare new ratings per 1,000 weekly active users and the 4 and 5 star share over the same dates.

## Part 9. The ratings check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. The app uses the native prompt only: StoreKit on iOS, the In-App Review API on Android.
2. The ask fires right after a named win, on a success screen.
3. No ask at launch, in the first session or after an error.
4. Zero questions about the app before or during the prompt.
5. No screen splits happy users to the store and unhappy users to a form.
6. No reward, discount or free feature in return for a rating.
7. A "Rate us" button links to the store page and never calls the API.
8. Android calls are spaced by a month or more.
9. A feedback path sits in Settings, open at all times.
10. A reply plan covers every review of 3 stars or fewer.
11. Each reply names the issue and the fix, with no marketing.
12. Bad reviews are tagged, counted and turned into a fix list.
13. Weekly metrics are set, with a baseline.
14. Every number came from the owner or carries a source.

## Part 10. Output format

1. **Facts used:** the owner's numbers and the gaps.
2. **Win moment:** 1 sentence, plus the screen where the ask fires.
3. **Conditions:** the rules that gate the ask, as a numbered list.
4. **Code note:** the API call for each platform and the "Rate us" link.
5. **Other asks:** support, Settings and screenshots, with 1 line each.
6. **Reply templates:** 1 for a bug, 1 for price and 1 for a missing feature.
7. **Fix list:** the top 3 complaint tags with counts, if reviews were given.
8. **Metrics:** the weekly list with today's baseline.
9. One line: "Ratings check: passed X of 14."
10. Up to 2 timing tests, each as A versus B.

Example of item 2:

Win moment: The user has finished their 3rd workout this week.
Screen: the workout summary, 3 seconds after it loads.

This example is made up.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/ratings-and-reviews
