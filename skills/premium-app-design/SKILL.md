---
name: premium-app-design
description: "Make an iOS app feel premium, past what AI and default iOS give you: a written design direction, haptics, animations and transitions, empty and error states, mascots and illustrations, sound, icons and type, onboarding polish and taste. Built from builders who shipped and measured it. Use it to polish an app that works but feels generic, or to plan what to polish first with little time."
---

# Premium app design

Make an app feel premium by stacking small, felt details on top of what AI builds: a clear direction, touch, motion, every state, real art and one icon style.

This skill covers how the app looks, moves and feels. For the paywall screen, use the paywall-design skill. For screen copy, use the copywriting-rules skill.

## Use this skill when

- Your app works but feels like every other AI-built app.
- You want to add haptics, animations or transitions and need rules.
- Your empty, loading and error screens are plain text or spinners.
- You pick icons, a mascot, illustrations or sounds.
- You have 1 hour, 1 day or 1 week to polish and need an order.

## How to apply it

1. Ask for 5 things: the app, the core action users repeat, 3 to 5 screenshots or a screen list, the tech stack and the time you have.
2. Score the app on the 3 design axes (part 2).
3. Write the design direction before you touch a screen (part 3).
4. Build the haptic map (part 4) and the motion plan (part 5).
5. Fix every state: empty, loading, error, success and limit (part 6).
6. Plan the art, the sound, the icons and the type (parts 7 to 9).
7. Polish the onboarding (part 10). Pick references to study (part 11).
8. Order the work by the time you have (part 12).
9. Run the polish check (part 13). Return the plan in the output format (part 14).

Never invent a number, a result, a quote or a builder. Use the user's numbers, or a number from this file with its source. Label any made-up number as an example.

## Part 1. What premium means

Premium is felt more than seen. It is the sum of small refinements across every tap.

- Chris Raroque says small refinements across the taps of an app compound into a premium, fun-to-use feel ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Apple tunes its defaults for a billion users: battery, accessibility and motion sickness. You can make other choices. That control of touch, motion and style is a small team's edge ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Wyatt Feaster puts it in 1 line: cheap apps leave doubt, premium apps are clear and guide the user through ([source](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Tim Gabe says the brain has no premium detector. It keeps score of each piece of evidence that a product is good ([source](https://www.youtube.com/watch?v=8EAYZe6y3I8)).

Why it pays:

- Benji says a poor-looking design blocks payment even with a good value proposition. He lists haptics and a credible, non-scammy UI as part of the bar ([source](https://www.youtube.com/watch?v=AKA2uYgwUyI)).
- Nadia Zueva says users close the app the moment they see AI slop. Her team redid all 152 outfit photos in Aesty ([source](https://x.com/nestymee/status/2123618141666455675)).
- Chris Raroque builds in crowded markets: calorie tracking, to-do, budgeting. He says people pay for his opinions on what the app should be ([source](https://x.com/raroque/status/2123421177360032066)).
- Adrian (@adrianabelarde) builds motion-heavy apps. Anim8 reached $1,300 MRR with no marketing ([source](https://x.com/adrianabelarde/status/2100169765163851805)).

## Part 2. Score the app first

Tim Gabe scores AI-built apps on 3 axes, each out of 5: point of view, consistency and execution ([source](https://www.youtube.com/watch?v=YS7uOXjmJTA)).

| Level | Point of view | Consistency | Execution | Total |
|---|---|---|---|---|
| 1 | 1 | 3 | 1 | 5/15 |
| 2 | 2 | 4 | 2 | 8/15 |
| 3 | 1 | 1 | 2 | 4/15 |
| 4 | 5 | 5 | 5 | 15/15 |

What the levels teach ([Tim Gabe](https://www.youtube.com/watch?v=YS7uOXjmJTA)):

- Level 3 scores lower than level 1. More context can make the AI worse.
- AI has an average, not a point of view.
- Level 4 has a person with vision in charge. That person decides what to cut and what the product should feel like.
- In a head-to-head study, the models with the best taste won on vague briefs. Given a specific creative direction, they lost to a model that followed it well.

How to score each axis, 1 to 5:

- **Point of view:** can you name the feel in 3 words, and does each screen show it?
- **Consistency:** do icons, type, colors, spacing and motion match on every screen?
- **Execution:** does each tap give feedback, and does every state work?

Write the 3 scores and 1 line of reason per score. The lowest score is where you start.

## Part 3. Write the direction before the screens

Direction beats taste. Settle the visual language before you fix any flow, so every fix feels like the same product ([Tim Gabe](https://www.youtube.com/watch?v=YA3QpYIKqNI)).

- Tim Gabe's direction for Undertone sits between clinical and minimal, with personality. The palette: pistachio and sage on off-whites, with charcoal that is never fully black ([source](https://www.youtube.com/watch?v=YA3QpYIKqNI)).
- Give your AI coding tool this brief at the top of every design prompt.

The direction brief:

1. Feel: 3 words, plus 1 thing the app is not.
2. References: 3 apps and the 1 detail you take from each.
3. Palette: background, text, 1 accent, 1 signal color.
4. Icons: 1 family and 1 weight (part 9).
5. Type: 1 or 2 typefaces and the sizes (part 9).
6. Motion: the default transition and the 1 signature moment (part 5).
7. Haptics: the haptic map (part 4).
8. Sound: on or off, and where (part 8).

## Part 4. Haptics

Haptics add a physical layer. Chris Raroque says physical feedback is addictive like clicking a pen, and users tapping around for fun is a good sign ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).

### Match strength to how often the action happens

- Light haptics for frequent, repeated taps, like entering a transaction. Heavier haptics for rarer actions, like changing tabs ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- In his budgeting app Luna, almost every button tap has a haptic ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).

### Apple's rules

Apple's [haptics guidelines](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) say 4 things that shape your map:

- Use haptics consistently. 1 pattern keeps 1 meaning across the app.
- Match the haptic's strength and sharpness to the animation it plays with.
- Avoid overusing haptics. Test with users to find the balance.
- Make haptics optional. Let people turn them off.

Chris puts a haptic on almost every tap. Apple warns against overuse. Resolve it with the map: light on frequent taps, stronger on rare ones, a toggle in Settings and a user test.

### The code

- UIKit: [UIImpactFeedbackGenerator](https://developer.apple.com/documentation/uikit/uiimpactfeedbackgenerator/feedbackstyle) has 5 styles: light, medium, heavy, soft and rigid.
- SwiftUI on iOS 17 and later: the [sensoryFeedback](https://developer.apple.com/documentation/swiftui/view/sensoryfeedback(_:trigger:)) modifier plays a [feedback](https://developer.apple.com/documentation/swiftui/sensoryfeedback) such as success, error, selection or impact with a weight.

### The haptic map

| Action | How often | Haptic |
|---|---|---|
| Log an entry | 10+ times a day | light impact |
| Switch tab | a few times a session | medium impact |
| Finish a goal | once a week | success |
| Failed save | rare | error |

The frequencies in this table are examples. Fill in your own actions.

## Part 5. Animations and transitions

### The 4 levels of feedback

Chris Raroque ranks the feedback for 1 change in 4 levels ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)):

1. The text changes at once.
2. A toast pops up.
3. An animation shows what changed.
4. A refined animation. His purple-orange gradient signals that something automated, or "magic", happened.

Aim for level 3 on every change. Save level 4 for the 1 signature moment.

### Slide pages, don't snap them

- Apple's apps switch tabs at once. Slide tab and page changes in from the previous page instead ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Luna's page transition took 5 days by hand. With Claude Code it takes under 1 hour ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).

### Prompt each part of a complex animation

- Apple's animation API is well covered in Claude Code's training data. A plain-English prompt has high odds of working ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- The basic animation took 1 prompt. The refined one took about 6 hours, 50+ prompts and 30+ colors tested ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Break a complex interaction into parts and prompt each one. Never send 1 "animate this" prompt ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE), [2](https://www.youtube.com/watch?v=MXLF8b15GhQ)).
- His Ellie dictation: the send button rotates into a check mark, the background grows from the microphone and the "listening" text fades with a spring. He wrote no line by hand ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE), [2](https://www.youtube.com/watch?v=MXLF8b15GhQ)).
- To animate a static image, upload it to Midjourney, hit loop and describe the motion. Remix the 4 variants until 1 works ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE), [2](https://www.youtube.com/watch?v=MXLF8b15GhQ)).

### Build 1 signature moment

Pick the moment users come back for and stack details on it.

- Tim Gabe built 7 elements into Undertone's recap. Among them: the Dynamic Island, a notification, a "tape" users pull to peel it open, and a payoff on 2 senses with confetti plus haptic ([source](https://www.youtube.com/watch?v=YA3QpYIKqNI)).

### Apple's motion rules

From Apple's [motion guidelines](https://developer.apple.com/design/human-interface-guidelines/motion):

- Add motion on purpose. Never add it for its own sake.
- Keep feedback animations brief and precise.
- Avoid motion on UI actions people repeat often. Let people cancel motion.
- Make motion optional. When [Reduce Motion](https://developer.apple.com/documentation/swiftui/environmentvalues/accessibilityreducemotion) is on, avoid large animations, mostly 3D ones. Swap slides for a fade.

## Part 6. Every state, not only the happy path

AI tools skip the plain parts: system status, undo and error recovery. Tim Gabe calls it design theater. It leaves users asking "Did the tap work?" ([source](https://www.youtube.com/watch?v=8EAYZe6y3I8)).

Test it his way: turn off the Wi-Fi mid-flow, fail a payment and empty every list ([source](https://www.youtube.com/watch?v=8EAYZe6y3I8)).

| State | Cheap | Premium |
|---|---|---|
| Empty | "No items" in gray text, no way out | A custom illustration and 1 button to the next step |
| Loading | A passive spinner | Status text that changes, a skeleton or an animation |
| Error | "Something went wrong" | "Password needs 8 characters" |
| Success | Nothing happens | A message, a screen or a short animation |
| Limit | A blurred screen | "2 of 2 sessions used" and the exact refresh date |

Sources for the rows:

- Empty states get custom illustrations, not plain text ([Chris Raroque](https://www.youtube.com/watch?v=MXLF8b15GhQ)). A dead end feels unplanned, so give an exit anywhere in the app ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- A passive loader says nothing. Understood waits feel shorter than uncertain ones ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)). Tim Gabe uses progress lines like "2 of 8" on status screens ([source](https://www.youtube.com/watch?v=0GMQRCnOQmo)).
- A prescriptive error lets users fix it at once. A generic one signals no care went in ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)). The example in the table comes from his video, with an example number.
- With no success state, users wonder if it worked. Wyatt Feaster points to Uber and Headspace as references ([source](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- The limit pattern is Tim Gabe's: a badge, 1 line and the refresh date ([source](https://www.youtube.com/watch?v=8EAYZe6y3I8)).

## Part 7. Mascots and illustrations

- After ChatGPT image generation, every app has illustrations. 1 or 2 prompts give generic results ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- His best illustrations took 30+ prompts, mixing styles from reference sites instead of copying 1 ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Commission a base mascot from an artist for a few hundred dollars. Feed it to ChatGPT for variations: searching, taking notes, sleeping, walking. His mascot is Lily the ghost ([source](https://www.youtube.com/watch?v=MXLF8b15GhQ)).
- Amy's onboarding was hand-drawn in Procreate by Cecilia. A one-shot GPT redo felt like every other onboarding this year ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Duolingo's mascot style still reads as Duolingo, even in a world of generated art ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Check every photo and image in the app for an AI look. Nadia Zueva replaced 152 ([source](https://x.com/nestymee/status/2123618141666455675)).

The method: 1 base character, drawn by a person. 1 pose per state. The same line weight and palette as the direction brief.

## Part 8. Sound

The Lab has no builder data on sound yet. Use Apple's rules and keep sound small.

- In silent mode, people expect sound effects and other audible feedback to stop ([Apple, playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio)).
- The system volume governs all in-app sound ([Apple](https://developer.apple.com/design/human-interface-guidelines/playing-audio)).
- Sync sound with haptics so the senses agree ([Apple, haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)).
- Put sound on the signature moment only, paired with the animation and the haptic. Add an off switch.

## Part 9. Icons and type

### Icons

- Most iOS apps use Apple's [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), so they look generic. Time spent picking icons shows ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Icon sets come in 3 families: thin lines, filled or heavy, and detailed multi-line ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- The biggest mistake is mixing them. Consistency matters more than which set you pick ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Mixed stroke widths, filled next to outline, or mixed opacities feel disjointed. Brains spot the pattern even when users can't name it ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Luna uses free thin Hero Icons. The selected tab switches from thin to filled, which adds depth ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).

### Type

The Lab has no builder data on fonts yet. Apple's [typography guidelines](https://developer.apple.com/design/human-interface-guidelines/typography) set the floor:

- Keep the number of typefaces low. Extra typefaces hide the hierarchy and feel inconsistent.
- On iOS, the default text size is 17 pt and the minimum is 11 pt.
- Your layout adapts to every Dynamic Type size.
- A custom font supports Dynamic Type and Bold Text, like system fonts do.

### Words on the screen

- Labels say the exact action: "Confirm purchase", not "Let's go" ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Helper text says what a field does. Example: where a note will show up ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- A line like "By continuing you agree to our terms" above a button makes the app feel real ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).

## Part 10. Onboarding polish

- Watch people use it. Chris Raroque did 30 onboarding calls in 2 weeks and shipped 933 updates. He says 2 calls teach more than 1 month of analytics ([source](https://x.com/raroque/status/2120267991514337332)).
- Fix old mistakes. He spent 6 weeks fixing onboarding and pricing in an older app. Revenue rose 41% ([source](https://x.com/raroque/status/2122746378560454988)).
- Move users from watching to doing with an interactive demo or a questionnaire ([Adam Lyttle](https://x.com/adamlyttleapps/status/2095303777125601448)).
- Show a screen recording of the feature, then a "Got it, let's go" button ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)).
- Ask progressive questions with tap buttons, not paragraphs. Keep screens short, at most 5 words, like TikTok captions ([Superwall](https://www.youtube.com/watch?v=D7eaHcznLZU)).
- Ask for a permission right before it matters, like location before the map ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Never ask twice for an email, phone or address the app already has ([Wyatt Feaster](https://www.youtube.com/watch?v=q4TdOOkCDbw)).
- Polish the first session after onboarding too. Nadia Zueva says people decide there if they buy, renew or churn ([source](https://x.com/nestymee/status/2123396786731761708)).

## Part 11. Taste and references

- Train your eye daily. Follow designers on X, bookmark what you like and scroll Mobbin a couple of minutes a day ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Ask Mobbin narrow questions. Search "tab bar" to compare icon styles against your direction ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Study good animations slowed down, frame by frame, in Mobbin's animation section ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Reverse engineer what feels smooth. Amy used the default iOS camera for months. A few hours studying ChatGPT's inline camera gave Amy a smoother one ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Treat AI's first output as the starting line. Every improvement starts from something that works ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Chris says that if you get it in 1 prompt, everyone else can too ([source](https://x.com/raroque/status/2103939277503767039)).
- Tim Gabe says a founder can plug Mobbin's MCP into an agent and get something decent in a day. That is the new floor ([source](https://www.youtube.com/watch?v=8EAYZe6y3I8)).

Keep the polish inside the product. Store pages and ads follow other rules:

- A designer's polished Habit Kit screenshots converted worse than the self-made ones in Apple's A/B test ([Starter Story](https://www.youtube.com/watch?v=I2GG0lyb_RI)).
- Polished, high-quality ad visuals brought zero revenue and a high cost per action ([Superwall](https://www.youtube.com/watch?v=7yLgHeYeQAE)).

## Part 12. What to do first with limited time

The premium version doesn't need to ship in version 1. Craft ships in layers ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).

- After Amy's new camera, most users never noticed. After 5 to 10 uses, they miss it in other apps ([source](https://www.youtube.com/watch?v=8mMH6Pq8qnE)).
- Amy's dictation fetches the 30 closest restaurants as context, so hard names come out right. The location feature is opt-in ([Chris Raroque](https://www.youtube.com/watch?v=8mMH6Pq8qnE), [2](https://www.youtube.com/watch?v=MXLF8b15GhQ)).

Order the work by cost and reach:

| Time | Do this |
|---|---|
| 1 hour | Write the direction brief. Fix mixed icons. Slide tab changes in (under 1 hour with Claude Code). |
| 1 day | Fix the 5 states on the core flow. Add the haptic map and a Settings toggle. Rewrite vague labels and errors. |
| 1 week | Build 1 signature animation (budget 6 hours). Commission a mascot and generate its state poses. |
| Later | Sound on the signature moment. Reverse engineer 1 smooth detail from a top app. |

Wyatt Feaster says none of his 12 fixes are hard to build ([source](https://www.youtube.com/watch?v=q4TdOOkCDbw)). Start with states and consistency, since they cost the least.

## Part 13. The polish check

Mark each line pass or fail. A line that does not apply counts as a pass.

1. A written direction brief exists and sits at the top of design prompts.
2. Each axis has a score, and the plan starts on the lowest one.
3. 1 icon family and 1 weight on every screen.
4. 2 typefaces at most, and text holds up at every Dynamic Type size.
5. A haptic map exists, matched to action frequency, with an off switch.
6. Page and tab changes animate. Reduce Motion swaps them for a fade.
7. Each change gets level 3 feedback or higher. 1 moment gets level 4.
8. Every empty state has art and 1 way forward.
9. No passive spinner. Every error says how to fix it.
10. Every action ends in a visible success state.
11. Illustrations come from 1 base style, with no one-shot AI art.
12. Sound, if any, stops in silent mode and plays on 1 moment only.
13. Permissions come right before they matter. Nothing gets asked twice.
14. You tested offline, a failed payment and empty lists.
15. Every number in the plan came from the user or carries a source.

## How to count

- Icon family: thin line, filled or detailed multi-line. 1 family per app.
- Typeface: each font family. Weights of 1 family count as 1.
- States: empty, loading, error, success and limit, per screen with data.
- Signature moment: the 1 screen users come back for on their own.
- Feedback level: the highest of the 4 levels in part 5 that a change shows.

## Part 14. Output format

1. Scores: point of view, consistency, execution, each out of 5, with 1 line of reason.
2. The direction brief: the 8 lines from part 3, filled in.
3. The haptic map: action, frequency, haptic, plus the API to use.
4. The motion plan: the default transition, the signature moment and the Reduce Motion fallback.
5. The state table: each state on the core flow, cheap now versus premium next.
6. Art, sound, icons and type: 1 line each with the choice.
7. Onboarding: up to 5 fixes, in order.
8. The work plan: tasks sorted into 1 hour, 1 day, 1 week and later.
9. One line: "Polish check: passed X of 15."
10. Up to 3 prompts to paste into the AI coding tool, 1 per sub-animation or fix.

Example of item 10:

Prompt 1: When the user taps send, rotate the send icon into a check mark over 0.3 seconds with a spring.
Prompt 2: At the same time, expand a background circle from the microphone button to fill the input bar.
Prompt 3: Fade the "Listening" label out as the circle grows. Play a light impact haptic at the end.

The timings in this example are examples.

From the consumerlabs.app skill library, always up to date at https://github.com/jlasne/consumerlabs/tree/main/skills/premium-app-design
