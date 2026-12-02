[![Admir Sabanovic — industrial software and applied AI. A CNC tool over a milled pocket.](assets/profile-hero.png)](https://admir.dev/)

I build software for machines and the people who use them. My work has taken me from a Siemens CNC controller in Chemnitz to an asset-tracking system for 1,000 devices in Sweden.

**[Try the CNC energy replay](https://admireswe.github.io/AdmireSwe/demos/spindle-ledger/)** · [Explore the interactive portfolio](https://admir.dev/) · [Open the desktop](https://admir.dev/desktop/index.html) · [LinkedIn](https://www.linkedin.com/in/admir-sabanovic-cs-kalmar/)

## What happened on the machine?

At TU Chemnitz, a Siemens SINUMERIK controller was returning readings, but the SMARAGD dashboard was missing values. I traced the problem to the API, corrected the machine assignment, and checked the display against the live controller. In the integration work, 32 of 38 queried OPC UA nodes returned good readings. I mapped 24 signals into Telegraf.

**[Open the SMARAGD case study](https://admir.dev/apps/cdui/)** and enter **Tell me about Smaragd**.

**Spindle Ledger** is a small, public example of the next question I’d ask. When the spindle stops, how much power does the rest of the machine still draw? Pick a synthetic run, line up spindle speed with power, and change the electricity tariff to see the cost. Every interval behind the calculation is visible.

[![Spindle Ledger showing synchronised spindle-speed and power traces for a synthetic CNC run](assets/spindle-ledger.png)](https://admireswe.github.io/AdmireSwe/demos/spindle-ledger/)

[Launch Spindle Ledger](https://admireswe.github.io/AdmireSwe/demos/spindle-ledger/) · [Read the calculation and tests](demos/spindle-ledger/) · [Download the project ZIP](https://github.com/AdmireSwe/AdmireSwe/archive/HEAD.zip)

## How I build with AI

**ATLAS Knowledge.** I split a document-search feature across six coding agents and brought their changes together in one API. The interesting review question was whether a document outside a user's permissions could affect which results ranked highest. The implementation filters candidates before ranking. The merged PR includes the integration decisions, failure cases and verification steps.

[Read the engineering review](https://github.com/AdmireSwe/atlas-knowledge/pull/3) · [Explore ATLAS](https://github.com/AdmireSwe/atlas-knowledge)

**Conversational UI Runtime.** Type a request and the interface changes. A local interpreter turns the request into a structured screen description. The runtime validates it and renders a known set of components. Try it in English or German.

[Try the interface](https://admir.dev/apps/cdui/) · [Read the runtime architecture](https://github.com/AdmireSwe/cdui-runtime)

Based in Chemnitz and planning a move to Switzerland. I’m interested in software development and integration roles where I can stay involved through deployment.

## Swiss observation archive

I built [Franc Fixings](https://admireswe.github.io/franc-fixings/) and [Basel Weather Ledger](https://admireswe.github.io/basel-weather-ledger/) in December 2026. Together they cover 1,507 dates with a weekly extreme in the ECB’s EUR/CHF reference rate or the weather at Basel-Binningen.

**How to read my GitHub contribution graph.** Franc Fixings has 920 retrospective data commits. Each one uses the original ECB observation date as its Git author date, so historical green squares from this repository represent exchange-rate records imported in 2026. Basel Weather Ledger was published as a single data snapshot in 2026.

[![Swiss observation calendar showing 167 selected dates in 2022 and 1,507 across 2018–2026. Teal marks currency extrema, green marks weather peaks, and yellow marks both.](assets/observations.svg)](https://admireswe.github.io/basel-weather-ledger/)
