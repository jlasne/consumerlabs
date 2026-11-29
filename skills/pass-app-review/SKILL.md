---
name: pass-app-review
description: "Get your app through Apple App Review on the first try. A pre-submit check by area (payments, accounts, content, metadata, design, links), a review notes template and a reply plan for rejections, each rule tied to its App Review Guideline number. Notes Google Play rules where verified. Use it before you submit a new app or update, or right after a rejection."
---

# Pass App Review

Make the reviewer's job easy and give Apple zero reasons to say no. Check every rule against its guideline number before you hit submit.

This skill covers the App Review process. For the store page that sells the app, use the app-store-page skill. For paywall layout, use the paywall-design skill.

## Use this skill when

- You submit a new app to the App Store for the first time.
- You ship an update with new features, payments or logins.
- You got a rejection and need to reply or appeal.
- You built the app with AI and want to catch what reviewers flag.
- You also ship on Google Play and want the matching rules.

## How to apply it

1. Ask for 8 facts: the app, what it does, who it's for and how it makes money. Add the login methods and any user content. Add the platforms and any past rejection message.
2. Read the 12 common rejections (part 1).
3. Run the pre-submit check by area (part 2). Mark each rule pass, fail or not relevant.
4. Write the review notes from the template (part 3).
5. Set up the demo account and the extras (part 4).
6. After a rejection, follow part 5. After a spam rejection, follow part 6.
7. Return the result in the output format (part 8).

Each rule below names its guideline number and links to the source. Apple edits the guidelines without notice, so open the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and confirm each number before you rely on it. A rule labeled "builder's experience" comes from a builder, not from Apple.

Never invent a number, a rejection reason or a builder. Use the owner's facts, or a fact from this file with its source. Write every line with the copywriting-rules skill.

## Part 1. The 12 common rejections

pierredelcourr's post "12 reasons Apple rejects your vibe-coded app" lists these. Each one maps to an Apple guideline.

| # | Rejection (pierredelcourr) | Apple guideline |
|---|---|---|
| 1 | Demo login missing or broken | 2.1(a) |
| 2 | Stripe used for in-app digital purchases | 3.1.1 |
| 3 | Third-party login with no Apple option | 4.8 |
| 4 | No in-app account deletion | 5.1.1(v) |
| 5 | A wrapped website with no native features | 4.2, 4.2.2 |
| 6 | Scaled iPhone layout on iPad | 2.4.1 (partial match) |
| 7 | Screenshots that don't match the app | 2.3, 2.3.3 |
| 8 | Placeholder or "coming soon" screens | 2.1(a) |
| 9 | Dead support or privacy policy URL | 1.5, 5.1.1(i), 2.1(a) |
| 10 | User content with no report or block | 1.2 |
| 11 | A restore purchases button that fails | 3.1.1 |
| 12 | Paid features with no label | 3.1.2(c), 2.3.2 |

Two more patterns from builders:

- Frederick James lists unfinished screens, dark patterns and 1:1 copies of other apps as rejection causes ([source](https://x.com/frederickjames/status/2086419927548809285)). Apple's matches are 2.1(a) and 4.1 ([guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- Adam Lyttle says every new submission brings your whole portfolio to Apple's attention ([source](https://www.youtube.com/watch?v=hqdU_wmUuz0)). See part 6.

## Part 2. The pre-submit check by area

All guideline numbers link to the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/).

### Payments

- **Digital unlocks use in-app purchase.** Subscriptions, premium content and full unlocks go through Apple ([3.1.1](https://developer.apple.com/app-store/review/guidelines/)). License keys, QR codes and crypto wallets can't unlock features.
- **Stripe fits physical goods and 1-to-1 services.** Goods or services used outside the app take Apple Pay or a card form ([3.1.3(e)](https://developer.apple.com/app-store/review/guidelines/)). Real-time 1-to-1 services such as tutoring can use other methods too ([3.1.3(d)](https://developer.apple.com/app-store/review/guidelines/)).
- **US storefront links.** On the US storefront you may add buttons and links to other purchase methods ([3.1.1(a)](https://developer.apple.com/app-store/review/guidelines/)). Every other storefront bans them without an entitlement.
- **Restore works.** Add a restore mechanism for restorable purchases ([3.1.1](https://developer.apple.com/app-store/review/guidelines/)). Test it on a fresh install.
- **Purchases are visible to the reviewer.** In-app purchases must be complete, visible and functional. Explain any item the reviewer can't find in the review notes ([2.1(b)](https://developer.apple.com/app-store/review/guidelines/)).
- **Paid features carry a label.** Say what the user gets for the price before they subscribe ([3.1.2(c)](https://developer.apple.com/app-store/review/guidelines/)). Before a trial, show its length and what locks after it. Show the charges that follow too ([3.1.1](https://developer.apple.com/app-store/review/guidelines/)).
- **Subscriptions last 7 days or more.** Auto-renewable periods must last at least 7 days and work on all the user's devices ([3.1.2(a)](https://developer.apple.com/app-store/review/guidelines/)).
- **No fee for built-in features.** You can't charge for the camera, push notifications or Screen Time APIs ([4.10](https://developer.apple.com/app-store/review/guidelines/)). Frederick James adds that charging for your own features built on top of them is fine ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **Offers get cleared first.** Frederick James says extra onboarding paywalls and abandon or paywall-close offers need 2 things ([source](https://x.com/frederickjames/status/2114347402819690646)). A mention in review notes and explicit Apple approval. Builder's experience. Apple's base rules: describe all features in the notes ([2.3.1(a)](https://developer.apple.com/app-store/review/guidelines/)) and never trick users into unwanted purchases ([5.6](https://developer.apple.com/app-store/review/guidelines/)).
- **Weigh each paywall trick.** Frederick James made $2,700 from a lifetime offer shown when people left checkout ([source](https://x.com/frederickjames/status/2104522475761455536)). Adam Lyttle dropped remote paywall flags and abandon offers as not worth the review risk ([source](https://x.com/adamlyttleapps/status/2108741876123848822)). Pick 1 path and tell the reviewer.
- **Remote paywalls stay compliant.** Frederick James flags paywalls made non-compliant after review as risky ([source](https://x.com/frederickjames/status/2086419927548809285)). Apple bans hidden or undocumented features ([2.5.19](https://developer.apple.com/app-store/review/guidelines/)).

Google Play: digital goods and features use Google Play's billing system. Physical goods are an exception ([Google Play Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738)).

### Accounts

- **Demo account works.** Include demo account info and turn on your backend if the app has a login ([2.1(a)](https://developer.apple.com/app-store/review/guidelines/)). pierredelcourr lists broken credentials as a top rejection.
- **No login without a reason.** If the app has no account-based features, let people use it without a login ([5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/)).
- **Deletion inside the app.** If users can create an account, they must be able to delete it in the app ([5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/)).
- **An Apple-grade login option.** Google or Facebook login for the main account requires an equal option ([4.8](https://developer.apple.com/app-store/review/guidelines/)). It limits data to name and email, lets users hide their email and skips ad tracking without consent. pierredelcourr names Sign in with Apple as the fix.
- **4.8 exceptions.** Your own email login alone needs no extra option. Education, enterprise and government ID logins are exempt too ([4.8](https://developer.apple.com/app-store/review/guidelines/)).
- **Personal data stays optional.** Ask only for data the core feature needs or the law requires ([5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/)).

Google Play: apps with account creation need an in-app deletion path and a web link to request deletion. Declare it in the Data safety form ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/13327111)).

### Content and privacy

- **User content gets 4 tools.** A filter for objectionable posts, a report button with timely replies, a block button and published contact info ([1.2](https://developer.apple.com/app-store/review/guidelines/)). Apple names AI content creation apps in this rule.
- **Report and block sit where users meet.** Frederick James puts remove, report and block on the Friends screen, each with a confirmation ([source](https://x.com/frederickjames/status/2086419927548809285)).
- **Tracking asks first.** Get permission through App Tracking Transparency before you track users ([5.1.2(i)](https://developer.apple.com/app-store/review/guidelines/)).
- **Permissions stay optional.** Don't require push, location or tracking to use the app ([5.1.2(i)](https://developer.apple.com/app-store/review/guidelines/)). Purpose strings describe your use of the data ([5.1.1(ii)](https://developer.apple.com/app-store/review/guidelines/)).
- **Marketing pushes need opt-in.** Promotional pushes need explicit consent in your UI and an opt-out in the app ([4.5.4](https://developer.apple.com/app-store/review/guidelines/)). Frederick James caps marketing pushes at 1 to 2 a week ([source](https://x.com/frederickjames/status/2114347402819690646)). Builder's experience.
- **Live Activities carry no ads.** Apple bans spam through Apple services, Live Activities included ([4.5.3](https://developer.apple.com/app-store/review/guidelines/)). Frederick James lists marketing, discounts and timed offers in Live Activities as banned ([source](https://x.com/frederickjames/status/2114347402819690646)).
- **No forced ratings.** The app can't force a rating or review to unlock features ([3.2.2(x)](https://developer.apple.com/app-store/review/guidelines/)). Frederick James flags review asks in onboarding as a rejection risk ([source](https://x.com/frederickjames/status/2086419927548809285)).
- **Real proof only.** Frederick James lists fake testimonials and rewards for positive reviews as banned ([source](https://x.com/frederickjames/status/2114347402819690646)). Apple bans review manipulation ([5.6.3](https://developer.apple.com/app-store/review/guidelines/)).

Google Play: apps with user content need terms users accept, moderation and in-app reporting and blocking ([Google Play UGC policy](https://support.google.com/googleplay/android-developer/answer/9876937)).

### Metadata

- **Metadata matches the app.** Description, screenshots, previews and privacy info reflect the core experience ([2.3](https://developer.apple.com/app-store/review/guidelines/)).
- **Screenshots show the app in use.** Title art, a login page or a splash screen alone fails ([2.3.3](https://developer.apple.com/app-store/review/guidelines/)). Previews use screen captures of the app only ([2.3.4](https://developer.apple.com/app-store/review/guidelines/)).
- **Paid items flagged on the page.** Description, screenshots and previews say which items need a purchase ([2.3.2](https://developer.apple.com/app-store/review/guidelines/)).
- **Name and keywords stay clean.** The name stays under 30 characters. Keywords skip trademarks, popular app names and prices ([2.3.7](https://developer.apple.com/app-store/review/guidelines/)). Starter Story Build warns competitor names in the 100-character keyword field may get you rejected ([source](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- **No other platforms.** Leave Android names, icons and other marketplaces out of the app and the page ([2.3.10](https://developer.apple.com/app-store/review/guidelines/)).
- **What's New names the changes.** Significant changes get listed. Bug fixes can use a generic line ([2.3.12](https://developer.apple.com/app-store/review/guidelines/)).
- **No false claims.** Promoting features the app lacks or a false price can end your developer account ([2.3.1(a)](https://developer.apple.com/app-store/review/guidelines/)).

### Design and completeness

- **Every screen works.** Scrub placeholder text and temporary content before you submit ([2.1(a)](https://developer.apple.com/app-store/review/guidelines/)). Hide or remove each "coming soon" screen.
- **Zero crashes.** Test on a real device. Apple rejects binaries that crash or show obvious technical problems ([2.1(a)](https://developer.apple.com/app-store/review/guidelines/)).
- **More than a website.** The app needs features and UI beyond a repackaged website ([4.2](https://developer.apple.com/app-store/review/guidelines/)). Apps can't be mainly web clippings or a collection of links ([4.2.2](https://developer.apple.com/app-store/review/guidelines/)).
- **iPad looks right.** Apple says iPhone apps should run on iPad when possible ([2.4.1](https://developer.apple.com/app-store/review/guidelines/)). pierredelcourr says a scaled iPhone layout gets rejected. Builder's experience: test every screen on an iPad.
- **Native quality.** Frederick James passes subjective review with native SwiftUI, a responsive UI, proper permissions and complete features ([source](https://x.com/frederickjames/status/2086419927548809285)). He says slop gets more scrutiny and beautiful, useful apps get better treatment. Builder's experience.
- **Your own idea.** Don't copy a popular app or reuse another developer's icon or name ([4.1](https://developer.apple.com/app-store/review/guidelines/)).

### Links

- **Support URL reaches you.** The app and its Support URL include an easy way to contact you ([1.5](https://developer.apple.com/app-store/review/guidelines/)).
- **Privacy policy in 2 places.** Link it in the App Store Connect field and inside the app ([5.1.1(i)](https://developer.apple.com/app-store/review/guidelines/)). It names the data you collect, who you share it with and how users request deletion.
- **Every URL loads.** Submissions need fully functional URLs and no empty websites ([2.1(a)](https://developer.apple.com/app-store/review/guidelines/)). Open each link on a phone the day you submit.
- **Profile holds the links.** Frederick James puts 6 rows in Profile: subscription management, restore purchases, support, privacy policy, terms and delete account ([source](https://x.com/frederickjames/status/2086419927548809285)).

## Part 3. The review notes template

Apple rejects generic notes. New features and changes must be described with specificity ([2.3.1(a)](https://developer.apple.com/app-store/review/guidelines/)). Apple's help page lists what to cover ([Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)).

Write from a total beginner's point of view and skip AI-written text, as Frederick James advises ([source](https://x.com/frederickjames/status/2086419927548809285)). Fill in each line:

```
What it is: [App name] helps [who] [do what]. Business model: [free / subscription / one-time], [price].
New in this version: [each new feature, and the screen where the reviewer finds it]. (Updates only.)
How to test, in 5 taps:
1. Sign in with the demo account below.
2. Tap [tab] to [action].
3. Tap [button] to see [result].
4. Open [Settings > Subscription] to see the paywall and restore button.
5. Open [Profile > Delete account] to delete the account.
Demo account: [email] / [password]. A 2nd account with an expired subscription: [email] / [password].
Paid features: [list]. Each one shows a lock and the price before purchase.
Offers: [any discount, extra paywall or abandon offer, and when it shows].
User content: report and block sit on [screen]. We reply to reports within [time].
Sign-in: Sign in with Apple, Google and email. Account deletion: [screen].
External services: [payment processor, AI service, data provider].
Tested on: [iPhone model, iOS version], [iPad model, iPadOS version].
Regions: same features in all regions, or [the differences].
Video: [link to a screen recording of the main flow].
Contact: [name, phone, time zone].
```

Rules behind the template:

- Apple asks for 6 things: concept and business model, changes, purpose and audience, devices tested, external services and regional differences ([Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)).
- Explain non-obvious features and in-app purchases in the notes ([Apple, Before You Submit](https://developer.apple.com/app-store/review/guidelines/)).
- The video is builder's experience. Frederick James adds a demo video to each submission ([source](https://x.com/frederickjames/status/2091503229146194334)). Apple requires a video only for apps paired with hardware ([Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)).
- Frederick James thinks first submissions may get auto-rejected without notes and a demo, though he says he isn't 100% sure ([source](https://x.com/frederickjames/status/2086419927548809285)). Send both.

## Part 4. The demo account and the extras

From Apple's help page ([Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)):

1. Enter credentials that still work when review starts. Expired or changed credentials can get the submission rejected.
2. Add 1 set of credentials per account type in the Notes field.
3. For auto-renewable subscriptions, add a demo account with an expired subscription. The reviewer tests the full purchase flow.
4. Put any authentication code in the Notes in advance. Without it, review may need a call of 3 to 5 business days.
5. Keep your backend live during review ([Apple, Before You Submit](https://developer.apple.com/app-store/review/guidelines/)).
6. Update your contact info in App Review Information so Apple can reach you.
7. Can't share a demo account for legal or security reasons? Build a demo mode with full features, with Apple's prior approval ([2.1(a)](https://developer.apple.com/app-store/review/guidelines/)).

Unsure if your idea passes? Book a 30-minute App Review appointment over Webex before you submit ([Apple](https://developer.apple.com/distribute/app-review/)).

Google Play: if parts of the app need a login, give the reviewer all sign-in details. You can add up to 5 sets of instructions ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/9859455)).

### Timing

- Apple reviews at least 50% of submissions in under 24 hours and 90% in under 48 hours ([Apple](https://developer.apple.com/distribute/app-review/)).
- Repeated rejections for the same guideline make review take longer ([Apple, After You Submit](https://developer.apple.com/app-store/review/guidelines/)).
- An approved app can take up to 24 hours to appear on all storefronts ([Apple, After You Submit](https://developer.apple.com/app-store/review/guidelines/)).
- Expedited review fits a critical bug fix or a release tied to an event. Put the bug or the event and its date in the Notes ([Apple](https://developer.apple.com/help/app-review/after-submitting-for-review/request-expedited-review)). Frederick James uses it for marketing events too ([source](https://x.com/frederickjames/status/2086419927548809285)).

## Part 5. After a rejection

Read the message in App Store Connect. Find the guideline number and the exact step that failed. Then pick 1 of 4 paths.

### Path A: the reviewer is right

1. Fix the issue named and every other rule under that guideline.
2. Add a line to the review notes: "Fixed [guideline]: [what changed, on which screen]."
3. Resubmit. No appeal needed.

### Path B: the reviewer missed something

Click Reply to App Review in App Store Connect ([Apple](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review)). Be specific: the feature, the guideline and the step. Frederick James says to challenge wrong reviews with guidelines and evidence, and to stay clear and honest ([source](https://x.com/frederickjames/status/2086419927548809285)).

```
Hello,
Thank you for the review. The rejection cites guideline [number]: [their words].
[The feature] meets it. Here is where to find it:
1. [Step]
2. [Step]
Screenshot or video: [link].
[If a fix was made: what changed in build X.]
Could you take another look?
[Name]
```

Before and after:

- Before: This rejection is unfair. Other apps do the same thing. Please approve.
- After: The rejection cites 5.1.1(v). Account deletion sits in Profile > Delete account. Video of the 3 taps: [link].

Treat App Review with respect in every message. Apple's Code of Conduct covers how you talk to Apple ([5.6](https://developer.apple.com/app-store/review/guidelines/)). Frederick James calls complaining useless ([source](https://x.com/frederickjames/status/2086419927548809285)).

### Path C: request a call

After App Review replies, you can request a call in the same Reply window ([Apple](https://developer.apple.com/help/app-review/after-submitting-for-review/contact-app-review)).

- Confirm your contact details in App Review Information first.
- Give your time zone and a preferred language.
- Apple says calls are typically done within 3 to 5 business days.
- Frederick James says a call puts you in a separate queue with less competition and cuts the back-and-forth ([source](https://x.com/frederickjames/status/2086419927548809285)). Builder's experience.

### Path D: appeal

Appeal through the App Review Board form, not the Reply field ([Apple](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board)).

- Cite the guideline and explain point by point how the app meets it.
- Include only facts tied to the rejection.
- File 1 appeal per app and cover every guideline cited. One form holds up to 5 apps.
- Skip the appeal if you already fixed the issue and resubmitted.

Frederick James has his AI agent draft formal complaints with data examples ([source](https://x.com/frederickjames/status/2091503229146194334)). Use this skill to draft. Then rewrite the text in your own words before you send it.

### Live apps

Is the app already on the store? Bug fixes won't be delayed over guideline issues, except legal or safety ones ([Apple, After You Submit](https://developer.apple.com/app-store/review/guidelines/)). Say in App Store Connect that you'll fix the issue in the next submission.

Google Play: after a rejection tied to sign-in, update the sign-in details and resubmit. No support ticket needed ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/9859455)).

## Part 6. Spam rejections and your portfolio

- Apple's spam rule bans multiple Bundle IDs of the same app and copies of crowded categories ([4.3](https://developer.apple.com/app-store/review/guidelines/)). Dating, flashlight, wallpaper and simple timer apps need a meaningfully different experience.
- A builder submitted about 50 cloned apps in 1 week and got a termination notice ([consumerlabs.app](https://www.consumerlabs.app/)).
- Adam Lyttle says the era of an app a week is over. Every submission brings the whole portfolio to Apple's attention ([source](https://www.youtube.com/watch?v=hqdU_wmUuz0)).
- After a spam rejection, Adam Lyttle says to ask if the app is worth building ([source](https://x.com/adamlyttleapps/status/2108741876123848822)). Rethink it before you resubmit.
- Adam Lyttle cleans the portfolio first. Remove or update apps with no revenue and apps with AI-generated icons ([source](https://www.youtube.com/watch?v=hqdU_wmUuz0)).
- Adam Lyttle says people who vouch for your character over months help if Apple rejects you ([source](https://www.youtube.com/watch?v=hqdU_wmUuz0)). Build in public.

## Part 7. The review check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. Digital unlocks use in-app purchase. No Stripe for digital goods outside the US link rules (3.1.1).
2. Restore purchases works on a fresh install (3.1.1).
3. Each paid feature shows what you get and the price before purchase (3.1.2(c)).
4. Every offer and extra paywall is named in the review notes.
5. The demo account works, with an expired-subscription account if you sell subscriptions (2.1(a)).
6. Account deletion sits inside the app (5.1.1(v)).
7. Third-party login comes with an option that meets 4.8.
8. User content has filter, report, block and contact info (1.2).
9. Screenshots show the real app in use (2.3.3).
10. Zero placeholder or "coming soon" screens and zero crashes (2.1(a)).
11. The app does more than show a website (4.2).
12. Every screen works on iPad.
13. Support and privacy URLs load. The privacy link sits inside the app too (1.5, 5.1.1(i)).
14. Review notes follow the template, written by a person.
15. Every rule cites a guideline number or carries the builder's experience label.

## Part 8. Output format

1. **Facts used:** the owner's facts and the gaps.
2. **Risk list:** each failed rule with its area, guideline number and fix. Sort by risk.
3. **Review check:** one line, "Review check: passed X of 15."
4. **Review notes:** the filled template, ready to paste.
5. **Demo account plan:** the accounts to create and the Notes lines.
6. **Google Play notes:** the matching Play rules, if the app ships on Android.
7. **After a rejection only:** the path (A, B, C or D) and the reply, ready to paste.

Example of item 2:

1. Payments, 3.1.1: Stripe checkout unlocks Pro. Fix: move Pro to in-app purchase.
2. Accounts, 5.1.1(v): deletion goes by email. Fix: add Profile > Delete account.

This example is made up.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/pass-app-review
