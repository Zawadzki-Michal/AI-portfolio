---
title: "Datasette's extract columns feature and why I'm paying attention"
date: 2026-12-15
tags:
  - automation
  - devops
cta_text: "Played with Datasette yourself? I'd be curious what you've used it for."
cta_link: "/collaborate"
source_url: "https://simonwillison.net/2026/Dec/14/refactoring-tables/"
---

Hi there. So this one's a bit of a stretch from my usual Azure and infrastructure posts, but bear with me.

I came across Simon Willison's post about [refactoring tables in Datasette](https://simonwillison.net/2026/Dec/14/refactoring-tables/) Saturday morning and spent way too long poking around the demo. The "extract columns" feature lets you pull repeated values out of a column and turn them into a proper lookup table with foreign keys, all through a web interface. No SQL migration scripts, no manually wrangling CSVs. Just click through it.

Now, I'm not building data journalism tools or running SQLite databases in production. My day-to-day is more Terraform plans and Azure resource groups than normalising messy data. But something about this clicked for me anyway.

I keep running into situations where I've got some JSON output from an API or a quick export from a portal, and I need to make sense of it before I can automate anything useful. Usually I end up in VS Code squinting at nested objects, or dumping things into a spreadsheet that immediately becomes impossible to maintain. Last week I was trying to untangle a permissions export that had the same role names repeated dozens of times with slightly different casing, and I just gave up and fixed it by hand. Took an hour. The idea of a tool that just lets you reshape data interactively, see what you're doing, and then export it clean — that's appealing.

What I don't fully understand yet is where something like Datasette fits in a workflow that's otherwise all infrastructure-as-code. If I'm already committing everything to git and running pipelines, do I want a web UI in the middle of that? Or is this more for the exploratory phase before you've figured out what the automation even needs to look like? I genuinely don't know. Probably depends on the situation.

Anyway, I'm going to mess around with it this week. Worst case I learn a bit more about SQLite. Best case I find a way to stop manually editing those config exports that keep tripping me up.

The whole Datasette Advent series has been interesting to follow, even when it's outside my usual lane.
