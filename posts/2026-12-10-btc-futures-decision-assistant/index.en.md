---
title: "I Built a BTC Trading Assistant That Can't Place an Order"
date: 2026-12-10
tags:
  - ai
  - automation
  - trading
cta_text: "Built something that keeps you honest instead of making you faster? I'd like to hear where you drew the line."
cta_link: "/collaborate"
linkedin_description: "New post is up — I spent weeks building a decision assistant that talks to Claude, draws on TradingView, and runs trades through hard rules. Then I backtested it and learned something uncomfortable about what it actually does."
---

Hi, it's Michał again. Lately most of my evenings after work have gone into one repo, a decision assistant for BTC perpetual futures, and it has grown into more than I planned.

The first thing I designed was what it's not allowed to do. It never places an order on its own. It pulls market data and lets Claude read all of it through a read-only MCP connection, and Claude hands me back a scenario with an entry zone, a stop, targets and an expiry.

The part I enjoy showing people most is the second MCP. Claude also talks to TradingView Desktop, and when I type /plan or /skalp it does a full top-down technical analysis, month down to 15 minutes, then draws it on the chart itself: levels, zones, fair value gaps, with price alerts set once I approve the plan. It started with BTC and now covers a pile of altcoins like SOL, XRP, HYPE, DOGE, LINK and AVAX, plus gold and USD/EUR. Still only lines on a chart, no orders.

Everything sits in a web terminal I built around it. It only listens on my Tailscale network, so I can open it from my phone and nobody else can. The small "Local LLM: ON" badge in the corner is an Ollama model reading chart images on my own machine, next to the Claude CLI.

![The Now tab of the terminal](/posts/2026-12-10-btc-futures-decision-assistant/terminal-now.webp)

![The Analysis tab with indicators, levels and regime](/posts/2026-12-10-btc-futures-decision-assistant/terminal-analysis.webp)

The newest piece is Edge Desk, a dashboard where four different trading repos each cast a vote on an instrument by fixed rules, and the trade idea comes out of the votes. It's paper only. Nothing in it places orders, which I double-checked more than once.

![Edge Desk dashboard with four repo votes and a paper day-trading plan](/posts/2026-12-10-btc-futures-decision-assistant/edge-desk.webp)

Back to the BTC side for the part I spent the most time on, the Entry Gate. Closed 15 minute candles go through hard rules: no trading at night, none around big macro releases, loss limits, a cooldown after stops. Only when every item passes does Claude get asked, and its only power is to say wait. If it says go, I get a proposal in Telegram with Accept and Reject, and on Accept the code re-checks against a fresh quote before sending a limit order with the stop attached. A kill switch blocks any new exposure instantly.

Then came the humbling bit. I replayed the same rules over history, and it told me rules-only setups are roughly random entries once you count costs. Ouch. A Markov regime engine showed no directional edge out of sample either. How naive was I to think a few weeks of evenings would crack that?

So the gate is for discipline, I think. It keeps me out of impulse candles and stops me chasing after a loss. Whether that's worth a whole system, I still don't fully know.

This is a personal experiment, not financial advice, and I'd be wary of anyone selling you an edge.
