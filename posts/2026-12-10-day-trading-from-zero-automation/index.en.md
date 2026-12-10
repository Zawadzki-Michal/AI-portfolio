---
title: "My Cron Job Skipped Every Run, and It Was My Safety Check's Fault"
date: 2026-12-10
tags:
  - automation
  - devops
  - ai
cta_text: "Automating content too? I'd like to hear how you stop it posting twice."
cta_link: "/collaborate"
linkedin_description: "New post is up — I built what I thought was a responsible safety check for my scheduled publishing, and it turned out to be the exact reason nothing got posted for two days straight."
---

Hi, it's Michał again. I've been building a futures course for beginners called [Day Trading From Zero](https://daytradingfromzero.com/), and most of my time has gone into the machinery that gets a lesson from a spreadsheet row to someone's phone.

The plan is 400 lessons in 24 chapters, all in one CSV that is the source of truth. A small Python CLI picks the next lesson whose prerequisites are approved, builds a working folder with the script, article, quiz and descriptions, and then stops until I review it. Claude Code works the repo, guided by a CLAUDE.md that spells out the hard rules: no hype, no profit claims, and every number in a script or chart comes from a data file with an assertion, never typed by hand. The host, Theo, is AI generated, voice included, and every description says so.

Each chapter then gets a second life. The lesson scripts and the same Theo voice clips are reused to build a 12 to 15 minute 16:9 film for the whole chapter, so nothing is recorded twice. Next to the film sits a long written guide and an extended module with a longer quiz and a final exercise, so a chapter can be watched in short pieces or worked through in one go. The first one, [Futures Basics for Beginners](https://www.youtube.com/watch?v=0CAb2vjZm_s), is already on YouTube, and its guide and quiz are on the site.

The lessons live on an Astro site with an article, a video, a quiz and a small interactive exercise each, like a tick ladder or a symbol decoder. Production only shows lessons I've approved.

![The Day Trading From Zero home page with Theo, the AI-generated host](/posts/2026-12-10-day-trading-from-zero-automation/site-home.webp)

![A lesson page with worked examples and a scenario to try](/posts/2026-12-10-day-trading-from-zero-automation/site-lesson.webp)

Then there's the scheduling. A GitHub Actions cron publishes one approved lesson a day to Instagram Reels and Facebook Reels, with educational image posts on Tuesdays and Thursdays and text posts on Facebook. YouTube is a local task on my machine, because uploads through the API always land as private and something has to flip them to public. Every publication creates a git tag per lesson and platform, and that tag is the one-time ledger, so a rerun can never post the same lesson twice. Daily publishing sits behind a switch, and manual runs default to a dry run.

The bit that taught me something came on 9 and 10 December. I had a guard that skipped the run unless it started inside a time window, which sounded responsible. GitHub delayed the cron by hours both days, the guard decided it was too late, and nothing went out. Haha, a safety check that safely did nothing. Now the job runs at a fixed time, late runs still publish, and the tag ledger is what stops doubles.

The other humbling part was reading my own lessons back. A growth audit I ran found one lesson saying a future rises when the index rises, with no qualification, and another treating a market order as certain to fill at the displayed price. Both wrong enough to re-record. Automating publishing makes you very aware that it also publishes your mistakes faster.

And since you might be wondering how it's going: in the first week, 3 to 9 December, the YouTube channel got 298 views and 2 subscribers, with about an hour of total watch time. 116 of those views came in the last 48 hours. That's tiny, and I'm happy to say so out loud. I can't tell yet what drove the jump, the daily schedule or just luck on one short, and one week tells me very little either way.

![YouTube Studio for the first week: 298 views, 116 in the last 48 hours, 2 subscribers and 1 hour of watch time](/posts/2026-12-10-day-trading-from-zero-automation/youtube-first-week.webp)

It's education only, no signals and no performance claims. If you automate content too, I'd be curious what your version of that tag ledger looks like.
