---
title: "UI smells in LLM apps and why I keep noticing them now"
date: 2026-12-07
tags:
  - ai
  - devops
cta_text: "Noticed any of these in tools you use? I'd be curious what bugs you most."
cta_link: "/collaborate"
source_url: "https://simonwillison.net/2026/Dec/7/llm-ui-smells/"
---

Hi there. I came across Simon Willison's piece on [LLM UI smells](https://simonwillison.net/2026/Dec/7/llm-ui-smells/) after work today and it's been rattling around in my head since.

The basic idea is that there are patterns in how LLM-powered interfaces get built that signal something's off — not broken exactly, but designed in a way that's going to frustrate people or hide what the model is actually doing. Things like hiding the prompt entirely, or making it impossible to see why the tool gave you what it gave you, or those loading spinners that tell you nothing about whether the thing is thinking, stuck, or about to spit out garbage.

I don't build LLM interfaces myself. My day-to-day is infrastructure and Azure, and the frontend stuff I touch is minimal. But I've been poking at AI tooling on the side — just trying things, seeing what's useful — and reading this made me realize I'd been noticing some of these smells without having a name for them. That vague frustration when a tool gives you an answer and you have no idea what it was actually working from, or when you can't edit the prompt it's using on your behalf. I'd been blaming myself for not understanding how to use the thing properly. Turns out some of it might just be the interface hiding too much.

What I keep thinking about is how this connects to the stuff I actually do know something about — debugging, observability, wanting to see what a system is doing rather than just trusting it. When I'm troubleshooting something in Azure I want logs, I want traces, I want to know what happened and in what order. The same instinct applies here, doesn't it? If an LLM tool won't show me what it's working with, I don't trust it, even if the output looks fine.

I'm still not sure where the line is between "the user doesn't need to see all this" and "you're hiding something important." Probably depends on who the user is and what they're trying to do. But I appreciated having a name for the feeling now — made me feel less like I was just being difficult about tools everyone else seems fine with.
