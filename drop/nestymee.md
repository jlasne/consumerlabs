# Nadia Zueva (@nestymee): experiments in consumer apps

Author: Nadia Zueva, X @nestymee. Compiled by consumerlabs.app on 2026-11-21 from posts Nadia Zueva shared in public. Each experiment links to its source post.

Who: Deep learning engineer building Aesty, an AI iOS stylist that builds outfits and try-ons from your own closet.
How they started: Went viral in February 2026 before the app could retain users, and churn followed. Stayed near 500 paying users all summer, then crossed $10K MRR on 21 Sep 2026.
How they grow now: Organic first: 20+ TikTok accounts, micro-influencers, Instagram, SEO and ASO, with ChatGPT ads as a test. Works on the first session, emails drop-offs and long-time subscribers, and auto-posts while keeping some manual actions.
Apps: Aesty ($10K MRR, 2026-09-21)

## 8 experiments

### Replaced photographing clothes with an on-device scan of the camera roll

- Date: 2026-09-14
- Topic: Onboarding
- Result: Digital closet built in ~2 mins
- In their words: "nobody wants to photograph their clothes so we killed this step. https://www.aesty.ai/ builds your digital closet from your camera roll in ~2 mins all on-device, nothing leaves your phone"
- Source: https://x.com/nestymee/status/2099502353208791428
- Lesson: Replace manual setup tasks with an automatic import from data users already have.
- Why it works: Photographing every item is a chore that stalls people before they see value. Scanning the camera roll uses photos that already exist, so the closet fills itself in about 2 minutes.
- Do pull from existing data on the phone and show the finished result fast.
- Don't copy the scan without saying plainly that it runs on-device and nothing leaves the phone.
- 3 steps: 1. List every setup task your onboarding asks users to do by hand. 2. Pick the slowest one and find data already on the phone that could replace it. 3. Build an on-device import, then tell users clearly that their data stays on their phone.

### Ran 20+ TikTok accounts for one app, warmed slowly like real users

- Date: 2026-11-16
- Topic: Content
- Result: 3 accounts bring most of the installs
- In their words: "i run 20+ tiktok accounts for one app 3 of them bring most of the installs, about 8 i've written off as dead accounts or dead formats, and i still can't tell which is which on day one"
- Source: https://x.com/nestymee/status/2122272045958656275
- Lesson: Run many warmed TikTok accounts, then back the few that pull installs.
- Why it works: Installs came unevenly: 3 of 20+ accounts drove most of them. Running many accounts gives more shots at finding the few that work, since you can't tell winners on day one.
- Do warm each account slowly like a real user and track installs per account before deciding which to keep.
- Don't judge an account too early or assume the weak ones failed for the same reason, since dead account and dead format look alike.
- 3 steps: 1. Create a small batch of TikTok accounts and warm each one slowly by using it like a real user. 2. Give each account a distinct format or angle so you can compare what works. 3. Track installs per account, then put more effort into the few that bring most of them.

### Found TikTok creators with Apify and had Claude draft each outreach email in the creator's language

- Date: 2026-08-28
- Topic: Content
- Result: 30% reply rate in 48h, for about $30
- In their words: "1) apify - scrape tiktok by niche hashtags 2) claude - drafts every email in the creator's language, i just hit send 3) gmail + app password - smtp/imap + warmup 4) sqlite + one python file - crm. so far 30% replies rate in 48h. total spend: ~$30"
- Source: https://x.com/nestymee/status/2093226760984998191
- Lesson: Draft each creator outreach email in the creator's own language, then send it yourself.
- Why it works: A message in someone's own language feels personal and is easier to answer. Scraping by niche hashtag also puts you in front of creators who already fit your app.
- Do scrape creators by niche hashtag, have Claude draft each email in their language, and read it before you hit send.
- Don't blast one English template to every creator or skip the warmup on your sending inbox.
- 3 steps: 1. Pick one niche and scrape TikTok creators from its hashtags with Apify. 2. Ask Claude to draft each email in the creator's language, then skim and send it. 3. Log every send and reply in a simple SQLite file, and check replies after 48 hours.

### Redid all 152 outfit photos in the app to remove AI-looking images

- Date: 2026-11-20
- Topic: Content
- Result: Not shared
- In their words: "users close the app the moment they see ai slop. in-app content matters a lot. ai-slop design gets closed and so do ai-slop photos. we redid all 152 outfit photos in our app with one skill"
- Source: https://x.com/nestymee/status/2123618141666455675
- Lesson: Replace AI-looking photos in your app with images that look real and consistent.
- Why it works: Nadia's view is that users close the app as soon as they spot AI-looking images, so in-app content shapes trust fast. The result was not shared, so treat this as a bet and watch early exits and first-session length.
- Do audit every image users see in their first session and fix the most AI-looking ones first.
- Don't assume the redo worked without comparing early exits and retention before and after the change.
- 3 steps: 1. List every image a new user sees in the first session and mark the ones that look AI-made. 2. Note your current early-exit rate and first-session length before changing anything. 3. Replace the marked images with real or clearly higher-quality ones, starting with the most visible screens. 4. Compare early exits and first-session length after the update and see if they moved.

### Made the first session the main focus, after onboarding was already working

- Date: 2026-11-19
- Topic: Retention
- Result: Not shared
- In their words: "main focus: first session experience. people decide in the first session if they'll buy, renew or churn. our onboarding numbers are pretty good, but what happens right after is where we struggle"
- Source: https://x.com/nestymee/status/2123396786731761708
- Lesson: Shift your focus from onboarding to what users see right after it ends.
- Why it works: Good onboarding numbers can hide a weak first session. Nadia says people decide in that first session whether they will buy, renew or churn.
- Do map the first session step by step, from the end of onboarding to the first moment a user gets value.
- Don't treat strong onboarding completion as proof that users understand or enjoy the product.
- 3 steps: 1. Write down every screen and action a user hits right after onboarding ends. 2. Watch session recordings or test with a few new users to find where they stall or leave. 3. Fix the biggest drop-off point, then compare buy, renew and churn rates for new users afterward.

### Went viral before the app was ready to keep users

- Date: 2026-10-07
- Topic: Retention
- Result: Crazy churn, in her words
- In their words: "then we went viral in feb and got crazy churn because the app wasn't ready to retain people."
- Source: https://x.com/nestymee/status/2107855278326886670
- Lesson: Fix your retention basics before you chase or accept a surge of new users.
- Why it works: A viral spike brings lots of people who try the app once. If the app doesn't give them a reason to return, most leave fast and the growth doesn't stick.
- Do check that new users reach a clear first win and have a reason to come back before pushing for reach.
- Don't treat a download spike as success until you see how many of those users return.
- 3 steps: 1. Watch your first-week return rate for new users and note where they drop off. 2. Fix the biggest early drop-off point, such as a confusing first screen or a missing first win. 3. Add a simple reason to return, like a reminder or saved progress, before you promote the app widely.

### Tried a UGC agency and paid ads at the start

- Date: 2026-10-07
- Topic: Ads
- Result: Neither worked at her scale
- In their words: "ugc agency in the beginning didn't work at all, paid ads didn't work either on our scale. So far what actually works for us now is organic content, micro influencers and fixing onboarding/first session"
- Source: https://x.com/nestymee/status/2107855278326886670
- Lesson: Skip agencies and paid ads early; fix onboarding and run organic content first.
- Why it works: At a small scale, paid channels and agencies burn budget before the app converts well. Organic content, micro influencers and a better first session gave Nadia Zueva results where those did not.
- Do fix onboarding and the first session before you pay to send more people into the app.
- Don't hire a UGC agency or start paid ads at the very beginning just because other apps do.
- 3 steps: 1. Review your onboarding and first session, and note where new users drop off. 2. Post organic content regularly and note which posts bring real installs. 3. Reach out to a few micro influencers and track installs from each one.

### Talked to users and watched TikTok instead of models, market reports and an early fundraise

- Date: 2026-10-15
- Topic: Building
- Result: Not shared
- In their words: "how to make your life harder as a b2c founder - build a 3-year financial model - read app market reports instead of your tiktok feed - discuss the product with ai agents instead of users - hire a big team, better yet an agency - run an a/b test on 40 users and trust it - raise a round before anyone has paid you"
- Source: https://x.com/nestymee/status/2110717746241826904
- Lesson: Learn from real users and your own TikTok feed before building models or raising money.
- Why it works: Direct conversations and watching what people actually post show real behavior and language. Models, reports and early fundraising rest on guesses made before any user has paid you.
- Do talk to real users about the product and watch what your target audience posts on TikTok.
- Don't trust a tiny A/B test, an AI agent's opinion or a long financial model in place of real user input.
- 3 steps: 1. Book short calls with real users and ask what they do today instead of pitching your idea. 2. Spend time in your TikTok feed noting how your target users talk about the problem. 3. Hold off on financial models, agency hires and fundraising until someone has paid you.

Profile: https://www.consumerlabs.app/nestymee
