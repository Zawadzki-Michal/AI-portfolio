---
title: "GitHub Code Quality settings actually working now, apparently"
date: 2026-11-30
tags:
  - devops
  - automation
cta_text: "Ever been bitten by org-level settings not doing what you expected? I'd love to hear about it."
cta_link: "/collaborate"
source_url: "https://github.blog/changelog/2026-11-30-github-code-quality-enablement-and-disablement-fixes"
---

Hi there. Quick one today because I spotted something in the GitHub changelog that made me wince a little in recognition.

GitHub just pushed a fix for a bug where your organization-level Code Quality settings weren't actually taking effect across all your repositories. The [changelog entry](https://github.blog/changelog/2026-11-30-github-code-quality-enablement-and-disablement-fixes) is pretty dry about it, but the detail that caught my eye was this: the bug could leave Code Quality running and incurring charges even after you'd turned it off.

That's the kind of thing that makes you check your billing dashboard immediately, isn't it?

I haven't been using GitHub Code Quality myself, mostly because I'm still getting comfortable with the basics of our CI pipelines at work and haven't had the headspace to layer in another tool. But the pattern here is familiar. You flip a switch at the org level, assume it's propagated everywhere, and move on. Months later you discover half your repos never got the memo. Or worse, you turned something off to stop spending money and it kept spending anyway.

I don't know how many people got hit by this or for how long. The changelog doesn't say, and I'm not going to pretend I have insider knowledge about GitHub's bug backlog. Org-level settings that don't actually apply org-wide are one of those quietly maddening things in platform administration. You think you've got consistency, you've documented it, maybe you even told someone "yeah, that's handled at the org level" and then it just wasn't true the whole time.

I ran into something like this last month with Azure policy assignments. Had a conversation with a colleague where I confidently said a particular tagging policy was enforced across our subscription. Spent an afternoon that week proving myself wrong when I actually went looking. The settings page said one thing, the resources said another. Found out because a cost report looked off and I started digging.

Anyway. If you're using GitHub Code Quality and you remember turning it off at some point, might be worth double-checking that it actually stayed off. The fix is live now, but the billing from before the fix is still your billing.
