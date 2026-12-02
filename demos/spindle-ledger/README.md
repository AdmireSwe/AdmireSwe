# Spindle Ledger

Inspect power and spindle speed across a synthetic CNC cycle and see how much electricity the machine consumes while its spindle is stopped.

**[Run Spindle Ledger in your browser](https://admireswe.github.io/AdmireSwe/demos/spindle-ledger/).**

**[Download the project ZIP](https://github.com/AdmireSwe/AdmireSwe/archive/HEAD.zip)**, extract it, then open `demos/spindle-ledger/index.html` in a browser. If you already have the standalone HTML file, open it directly. The file works offline. There are no dependencies, uploads or sign-in.

Choose a two-pass pocket, an inspection break or a warm-up sequence. Click the chart, step through samples with the keyboard slider, or press Play. Change the electricity tariff to see the run cost. Expand **Inspect intervals and calculations** for the underlying values.

## How the numbers work

Each sample holds its listed electrical power and spindle speed for 30 seconds. The chart uses steps because the intervals are constant. The final interval contributes a full 30 seconds.

- Total energy (kWh) = the sum of power (kW) × interval duration (seconds) / 3600.
- The zero-RPM subtotal uses the same formula on intervals where spindle speed equals exactly zero. The machine may still be performing setup or inspection, or running auxiliary equipment.
- Estimated cost (CHF) = total energy × the entered tariff (CHF/kWh). The example opens at CHF 0.24/kWh. Demand charges and time-varying tariffs are outside this model.
- The examples use deterministic synthetic signals. Totals and prices use the full underlying precision before display rounding.

## Test

`node --test test.mjs` runs the model checks using Node's built-in test runner. Test inputs include mixed interval lengths, low nonzero speed, zero or invalid tariffs and each bundled cycle.
