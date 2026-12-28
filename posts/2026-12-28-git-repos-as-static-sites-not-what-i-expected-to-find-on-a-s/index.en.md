---
title: "Git repos as static sites — not what I expected to find on a Saturday"
date: 2026-12-28
tags:
  - devops
  - automation
cta_text: "Have you tried publishing repos this way? Curious how it went."
cta_link: "/collaborate"
source_url: "https://simonwillison.net/2026/Dec/27/git-repos-static/"
---

Hi there. So I was poking around this weekend, no particular agenda, just reading whatever looked interesting, and I stumbled onto [this post from Simon Willison](https://simonwillison.net/2026/Dec/27/git-repos-static/) about publishing Git repos with a static site generator.

My first thought was honestly "wait, why would you want to do that?" I mean, GitHub already renders repos. GitLab does. What's the point of turning a repo into a static site?

But the more I sat with it, the more it started making sense to me. There's something appealing about having your code exist as just... files on the web. No platform in the middle, no authentication wall for public stuff, no dependency on a service staying exactly how it is today. I've had enough moments at work where something I relied on changed its interface or pricing that the idea of "it's just HTML files" has a certain charm to it now.

I don't have a use case for this yet, honestly. Most of what I work with lives in Azure DevOps repos and I'm not about to start mirroring those as static sites. But I keep thinking about documentation. We have a lot of internal runbooks and config references that live in repos, and sometimes I wish there was a cleaner way to browse them without firing up VS Code or clicking through the web UI.

Would this approach work for that? I genuinely don't know. The post got me curious about the mechanics — how you'd handle updates, whether you'd automate the rebuild on push, what the actual static output looks like for something with a lot of nested folders. I didn't dig into all of it yet.

What I like about finding stuff like this is it reminds me there are always more ways to solve a problem than the obvious one. I spend most of my day in Azure-land thinking about pipelines and infrastructure, and it's easy to forget that sometimes the answer is just "make it a bunch of HTML files and call it done."

Maybe I'll try it on a personal repo sometime and see what happens.
