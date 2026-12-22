# KNOTS

A map of the points two sides can't settle, and what eases if they do.

![Conflict map](docs/map.png)

1948 is Independence Day for one side and the Nakba for the other. Most conflict maps show territory. KNOTS shows the disagreements that keep a conflict tied, and what each one feeds.

The first map covers the Israeli–Palestinian conflict: **9 knots** (1948, refugees, Jerusalem, the 1967 lines, security, Gaza and others) linked to **18 outcomes**, from the Arab–Israeli wars to 7 October and the humanitarian catastrophe in Gaza.

Open a knot and you see how each side tells it, what each side needs, what each would have to give, and where something similar has been agreed before.

Then press **Find the deal**. The model settles one knot at a time, always picking the one that eases the most next. Relief spreads through the map, the timeline from 1948 to today loses fuel, and the terms for both sides build up beside it. With all nine settled, the tension index goes from 100 to 50.

You can ask two different questions. *Settled at the time* is a thought experiment about the past. *Settled today* keeps completed wars exactly as they happened and changes only what is still open.

**What this is not:** a forecast. The weights are assumptions drafted with AI, and historians have not reviewed them. They are on the map so people can argue with them.

![Find the deal](docs/deal.png)

## Run it

Open `index.html` in a browser. It is one self-contained file.

## How it works

**`knots-studio`** is a five-stage Islo Line. Each stage is its own agent and starts only if the previous one succeeded.

1. **Research** checks 1948 and UN resolutions 181 and 194 against accessible sources, and separates evidence from perspective and unresolved claims.
2. **Simulation** tests the scenario model: baseline, partial recognition, both terms, political pressure, reset.
3. **Experience** puts the evidence into the interactive map.
4. **Quality** tests the page in headless Chromium, fixes critical errors, and publishes it to Knowledge under the run ID.
5. **Pitch** records real browser interactions and produces a film and speaker notes.

**`knots-live-view`** is a one-stage script Line. `stage_started` and `finished` events from `knots-studio` trigger it. It takes the newest tested map from Knowledge, checks its data, and republishes the live conflict map. It makes no model calls.

**The model:** every node has a baseline score, and every link carries an assumed share of it. Settling a knot lowers its score, and the change spreads through the graph until it stabilises.

**Islo features used:** Factory, Lines, agents, Machines, event triggers, Knowledge, sandboxes and public shares.

## Files

- `index.html`: the interactive map, its data and the model
- `islo/knots-studio.manifest.json`, `islo/knots-studio.agents.json`: the five-stage Line and its agents' prompts
- `islo/knots-live-view.manifest.json`, `islo/knots-live-view/`: the event-driven Line that republishes the map
