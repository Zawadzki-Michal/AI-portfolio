---
title: "GPT-Ada in Copilot — what does that even mean for me?"
date: 2026-12-21
tags:
  - ai
  - devops
cta_text: "Using Copilot day-to-day? I'd be curious what model you think you're actually talking to."
cta_link: "/collaborate"
source_url: "https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/"
---

Hi there. Saw this come through on the GitHub Changelog this morning and had to stop and think about it for a minute — [GPT-Ada is now in private preview for GitHub Copilot](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/). Limited group of customers, private preview, the usual language.

So here's where my brain went: I use Copilot. Not constantly, but enough that it's part of how I write Terraform and bash scripts at this point. And I genuinely have no idea what model is running under the hood when I'm using it. Is that weird? I just accept the suggestions or don't, and I've never really thought about whether the model powering it matters to my day-to-day.

Now there's a new one, apparently. Ada. I know the name from OpenAI's pricing tiers — Ada was always the cheaper, faster, less capable option compared to the bigger models. So is this about speed? Cost for GitHub? Some specific use case where a lighter model actually works better for autocomplete than the heavier ones?

I genuinely don't know. The changelog post doesn't say much beyond "it's in preview." Which is fine, that's what changelogs are for, but it leaves me wondering what problem this solves. Maybe latency? I've definitely noticed Copilot suggestions lagging sometimes, especially when I'm in the middle of a longer block of infrastructure code and it's trying to predict something complex. If Ada is faster and good enough for most completions, that might actually be the win here.

Or maybe I'm overthinking it and this is just GitHub experimenting with options before deciding what to offer more broadly.

What's sitting with me is the realisation that I've been treating Copilot like a black box. It suggests, I accept or reject, done. I haven't thought about what's actually happening in there, whether different models would change how I work with it, or whether I'd even notice the difference. Probably says something about how quickly I've absorbed these tools without really understanding them. I was messing around with a storage account deployment yesterday evening, Copilot autocompleting half my resource blocks, and it genuinely never crossed my mind to wonder which model was doing the guessing.

I'm not in the private preview so I can't test it myself. But if you are, I'd be curious whether Ada feels different — faster, less sharp, whatever. Or if it's one of those swaps where nobody can actually tell.
