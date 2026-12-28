# Reproducible championship estimates

## 28 December 2026 calculation

Version `weekend-bootstrap-1.0.12` records a fresh check of the FIA final championship-points document, the post-season decision list, MotoGP's final standings and both completed calendars. The FIA web classifications table still omitted Abu Dhabi when checked, so it was not used in place of the final FIA championship-points document. The official final totals and the empirical method are unchanged.

Both 2026 championship seasons are complete, so there are zero remaining Grands Prix, Sprints and maximum available points. The program nevertheless executed 200,000 trials per championship with seeds F1 `20261228` and MotoGP `20261229`; the already-clinched champions won every recorded path. Formula 1 constructors used the same 200,000 driver-outcome paths. Mathematical eligibility and maximum points remain recorded separately from the simulations.

Run:

```bash
python championship_model.py --inputs inputs-2026-12-28.json --output reproduced.json --simulations 200000 --seed 20261228 --moto-seed 20261229 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records UTC calculation time, runtime, Python and NumPy versions, code/input hashes, seeds, trial counts, parameters, rolling held-out GP diagnostics and every invariant. A second identical run matched every substantive field after timestamp and runtime were excluded. The five held-out races remain diagnostics, not proof of championship calibration.

## 21 December 2026 calculation

Version `weekend-bootstrap-1.0.11` records a fresh official-source check of both completed championships, final classifications and calendars. The empirical method is unchanged.

Both 2026 championship seasons are complete, so there are zero remaining Grands Prix, Sprints and maximum available points. The program nevertheless executed 200,000 trials per championship with seeds F1 `20261221` and MotoGP `20261222`; the already-clinched champions won every recorded path. Formula 1 constructors used the same 200,000 driver-outcome paths. Mathematical eligibility and maximum points remain recorded separately from the simulations.

Run:

```bash
python championship_model.py --inputs inputs-2026-12-21.json --output reproduced.json --simulations 200000 --seed 20261221 --moto-seed 20261222 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records UTC calculation time, runtime, environment versions, hashes, seeds, trial counts, parameters, rolling held-out GP diagnostics and every invariant. A second identical run matched every substantive field after timestamp and runtime were excluded.

## 14 December 2026 calculation

Version `weekend-bootstrap-1.0.10` records the FIA stewards’ final, non-appealable decision on McLaren’s Abu Dhabi Right of Review petition and a fresh check of MotoGP’s official final standings. The decision leaves the published Formula 1 classification and both championship tables unchanged. The empirical method is unchanged.

Both 2026 championship seasons are complete, so there are zero remaining Grands Prix, Sprints and maximum available points. The program nevertheless executed 200,000 trials for each championship with seeds F1 `20261214` and MotoGP `20261215`; the already-clinched champions won every recorded path. Formula 1 constructors used the same 200,000 driver-outcome paths. Mathematical eligibility and maximum points remain recorded separately from the simulations.

Run:

```bash
python championship_model.py --inputs inputs-2026-12-14.json --output reproduced.json --simulations 200000 --seed 20261214 --moto-seed 20261215 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records UTC calculation time, runtime, Python and NumPy versions, code/input hashes, seeds, trial counts, parameters, rolling held-out GP diagnostics and every invariant. A second identical run matched every substantive field after timestamp and runtime were excluded. The five held-out races remain diagnostics, not proof of championship calibration.

## 7 December 2026 calculation

Version `weekend-bootstrap-1.0.9` adds the final Abu Dhabi Formula 1 weekend and records the FIA-published final classification and championship tables, including their notice that the order remains subject to McLaren's notice of intention to appeal Stewards' Document 62. The empirical method is unchanged.

Both 2026 championship seasons are complete, so there are zero remaining Grands Prix, Sprints and maximum available points. The program still executed 200,000 trials for each championship, using seeds F1 `20261207` and MotoGP `20261208`; the already-clinched champions won every recorded path. Formula 1 constructors used the same 200,000 driver-outcome paths. Mathematical eligibility, maximum points and simulated chances remain separate fields even though no future weekend is sampled.

Run:

```bash
python championship_model.py --inputs inputs-2026-12-07.json --output reproduced.json --simulations 200000 --seed 20261207 --moto-seed 20261208 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records the UTC calculation time, runtime, Python and NumPy versions, code/input hashes, seeds, trial counts, parameters, rolling held-out GP diagnostics and all invariants. A second identical run matched every substantive output after excluding timestamp and runtime. Because no completed-championship calibration set is included, the diagnostics remain limited race-level checks rather than evidence that the model is calibrated.

## 30 November 2026 calculation

Version `weekend-bootstrap-1.0.8` adds the completed Qatar Formula 1 and Valencia MotoGP weekends. The empirical method is unchanged; the assumption wording now refers to remaining-event entry overrides. Official final classifications, penalties and complete standings reconcile before the trials run.

Formula 1 has one Grand Prix and no Sprints remaining. The 2026 MotoGP championship season is complete, so it has zero remaining points and no future weekend is sampled. The program nevertheless executed 200,000 trials for each championship, using seeds F1 `20261130` and MotoGP `20261201`; each already-clinched entrant won all 200,000 model paths. Formula 1 constructors used the same 200,000 driver-outcome paths. Maximum possible points and mathematical status are calculated separately from simulated chances.

Run:

```bash
python championship_model.py --inputs inputs-2026-11-30.json --output reproduced.json --simulations 200000 --seed 20261130 --moto-seed 20261201 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records the model/code/input hashes, environment versions, UTC timestamp, runtime, five rolling held-out GP diagnostics and every invariant. The remaining Formula 1 round uses the confirmed Haas entry override; MotoGP entry assumptions no longer affect a completed season. No completed-championship calibration is available, and the diagnostics do not establish predictive calibration.

## 23 November 2026 calculation

Version `weekend-bootstrap-1.0.7` adds the completed Las Vegas Formula 1 and Portugal MotoGP weekends and maps the newly observed Ducati Lenovo and Pramac Yamaha substitute rides to their regular seats for future empirical resampling. Official standings, penalties and complete classifications reconcile before any trial runs. Formula 1 has two Grands Prix and no Sprints remaining; MotoGP has one Grand Prix and one Sprint remaining.

Both riders' championships, and the Formula 1 constructors' championship, are mathematically clinched in the verified input. The program still executed 200,000 trials for each championship as required, with seeds F1 `20261123` and MotoGP `20261124`; each clinched entrant won all 200,000 model paths. Maximum possible points and eligibility are calculated separately from the Monte Carlo result.

Haas confirmed Rafael Câmara for the final two Formula 1 rounds, and Yamaha confirmed Toprak Razgatlıoğlu's Valencia absence with Augusto Fernández planned as replacement. The unavailable regular entrants are forced to zero; substitutes are not individually forecast. The checked Valencia page had not published a definitive entry list for other conditional returns, so those seats retain the documented regular-grid assumption. These assumptions cannot change an already-clinched riders' title.

Run:

```bash
python championship_model.py --inputs inputs-2026-11-23.json --output reproduced.json --simulations 200000 --seed 20261123 --half-life 5 --concentration 15 --batch-size 10000
```

The saved output records model/code/input hashes, environment versions, timestamps, runtime, five rolling held-out GP diagnostics and every invariant. No completed-championship calibration is available; the diagnostics do not prove predictive calibration.

## 17 November 2026 corrective calculation

Version `weekend-bootstrap-1.0.6` adds classification/status consistency checks; the bootstrap method is unchanged. `correct_2026_11_17.cjs prepare` constructs the corrected inputs from the preserved 16 November snapshot. Run the command below, then `node motorsport/model/correct_2026_11_17.cjs apply` from the repository root. The preparation script refuses to overwrite its exact prior-page archive.

The official [Qatar Sprint timing sheet](https://resources.motogp.com/files/results/2026/QAT/MotoGP/SPR/Classification.pdf), retrieved 17 November, supplies all 16 classified finishers, one DNF, one DNS, total times/gaps, fastest lap and penalty log for the restarted 10-lap Sprint. Its SHA-256 is saved with the input. Aldeguer finished 11th after serving both long laps; Bagnaia did not start the restart. Earlier statements below about three confirmed retirements were incorrect and are superseded by this correction; old snapshots remain preserved for audit. The nine scoring places and championship points are unchanged. The Sprint fastest lap is not the Grand Prix race-lap record.

[Ducati's official 16 November announcement via MotoGP](https://www.motogp.com/en/news/2026/11/16/lecuona-to-stand-in-for-injured-bagnaia-in-portugal/1185490) confirms Lecuona replaces Bagnaia in Portugal. The existing override zeroes Bagnaia's scores without promoting other riders: the substitute occupies the sampled seat position. This is a regular-seat performance proxy, not a rider-specific Lecuona forecast; the mathematically eliminated substitute is not simulated individually. Valencia assumes a regular grid, with Bagnaia's return conditional on fitness. Maximum mathematical points remain participation-independent upper bounds. Other championship facts are retained from 16 November, not newly reverified.

Seeds: F1 `20261117`, MotoGP `20261118`; 200,000 trials each. Saved output includes timestamps, runtime, hashes, invariants and five held-out GP diagnostics. No completed-championship calibration is available. The corrected full non-scoring Sprint order and updated entry assumptions replace the incomplete prior empirical input.

## 16 November 2026 calculation

Run `weekend-bootstrap-1.0.5` with `inputs-2026-11-16.json`, 200,000 trials per championship and seeds `20261116` (Formula 1) and `20261117` (MotoGP). No championship round was held after the 9 November snapshot, so the verified results, official standings, scoring rules and remaining calendars are unchanged. `prepare_2026_11_16.cjs` copies that factual snapshot, advances the source-check date and records the latest entry uncertainty; `outputs-2026-11-16.json` records code/input hashes, runtime, probabilities and all invariant results.

The regular grid remains the future-entry assumption. MotoGP confirmed successful surgery for Francesco Bagnaia on 10 November, but said recovery progress would determine his return timeline. The checked Portugal event page had not published a definitive entry list, so the model does not invent an absence or replacement. The Qatar Sprint limitation remains: only the nine official point scorers and three confirmed retirements were available in indexed official material, so no unsupported non-scoring order or fastest lap is added.

## 9 November 2026 calculation

Run `weekend-bootstrap-1.0.5` with `inputs-2026-11-09.json`, 200,000 trials per championship and seeds `20261109` (Formula 1) and `20261110` (MotoGP). The input adds the completed São Paulo and Qatar weekends, reconciles the final post-penalty Formula 1 order, records the confirmed Qatar medical withdrawals and maps the one-off Rafael Câmara and Jake Dixon substitute results to the regular Haas and Honda seats for future sampling. `prepare_2026_11_09.cjs` records the mechanical construction from the previously verified snapshot; `outputs-2026-11-09.json` records hashes, runtime, probabilities and invariants.

The indexed Qatar Sprint report exposed the nine points finishers and confirmed three retirements but not a complete non-scoring classification or lap table. Those confirmed facts are retained; unsupported positions and a Sprint fastest lap are not invented. No Portugal absence is forced for riders who missed the Qatar Grand Prix because no later-round withdrawal was confirmed at calculation time.

## 2 November 2026 calculation

Run `weekend-bootstrap-1.0.4` with `inputs-2026-11-02.json`, 200,000 trials per championship and seeds `20261102` (Formula 1) and `20261103` (MotoGP). The input adds the latest completed round for each series, reconciles final standings, maps the one-off Haas substitute result to the regular seat for future sampling, and applies Yamaha's confirmed Qatar withdrawal. `prepare_2026_11_02.cjs` records the mechanical input construction from the previously verified snapshot; `outputs-2026-11-02.json` records hashes, runtime, probabilities and invariants.

The Malaysia Sprint input includes the nine officially reported point scorers. The indexed official report did not expose a complete Sprint classification or lap table, so non-scoring positions and a Sprint fastest lap were not invented. This is a documented limitation of the empirical sample.

v20 uses the independently executed **experimental empirical Bayesian weekend bootstrap**, version `weekend-bootstrap-1.0.3`. Version 1.0.3 supports a points-scoring Sprint followed by a cancelled Grand Prix: the Sprint reconciles current points, while the incomplete weekend is excluded as a template for a future full weekend.

The estimates are conditional on the documented model and entry assumptions. They have not been calibrated against completed historical championships. Finite observed outcomes cannot represent every mathematically possible upset. **Zero simulated titles is not mathematical elimination.**

## Reproduce the saved edition

Use Python 3.12.14 and NumPy 2.3.5 for the recorded environment. From this directory:

```bash
python -m pip install -r requirements.txt
python championship_model.py --inputs inputs-2026-11-17.json --output reproduced.json --simulations 200000 --seed 20261117 --half-life 5 --concentration 15 --batch-size 10000
```

F1 uses seed `20261117`; MotoGP uses `20261118`. Each championship runs 200,000 trials. F1 constructors use the same 200,000 driver-outcome paths. The generator is NumPy `PCG64`; batch size is part of the reproducibility parameters. Calculation timestamps and elapsed time change on a rerun; entrant title counts, probabilities, eligibility and diagnostics must match for the recorded environment and inputs.

The output records model version, UTC calculation time, elapsed seconds, Python/NumPy versions, code and input SHA-256 hashes, seeds, simulation count, parameters, checks and results. Inputs preserve result facts, official source URLs, downloaded-source hashes, calendars, scoring-rule references, viewing-time conversions and entry assumptions. Full organiser pages and PDFs are not republished.

## Inputs and rules

- Twenty-three completed 2026 F1 GPs, twenty-one completed MotoGP GPs, six completed F1 Sprints and twenty-two completed MotoGP Sprints. The Australian MotoGP Sprint is followed by a cancelled GP and is therefore recorded as a partial round. All published session points reconcile with final standings; F1 driver and constructor totals also reconcile. Final results and penalties are used. The Abu Dhabi Formula 1 classification and standings are unchanged after the FIA rejected McLaren’s Right of Review petition in a decision that is not appealable.
- F1 GP scoring: 25, 18, 15, 12, 10, 8, 6, 4, 2, 1. Sprint: 8 through 1. No fastest-lap bonus. Source: FIA 2026 General Provisions issue 03, articles A2.1–A2.2; Sporting Regulations issue 08 for classification rules.
- MotoGP GP scoring: 25, 20, 16, 13, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1. Sprint: 12, 9, 7, 6, 5, 4, 3, 2, 1. Source: FIM Grand Prix Sporting Regulations updated 13 September 2026, article 1.28.
- F1 championship ties compare counts of GP first places, then second places and so on, followed by qualifying counts under article A2.1.4(c). MotoGP compares GP finishing counts, excluding Sprint placings, then the latest date of the highest achieved GP place under article 1.28.7. Any unresolved simulated tie is explicitly counted rather than randomly assigned.
- No 2026 F1 or MotoGP championship session remains in the latest inputs. Earlier dated inputs retain their then-current calendars and assumptions for reproducibility.

## How the simulation works

1. Build complete finishing-position vectors from official classified results. Unclassified, retired or absent entrants receive position zero and no points; a classified F1 retirement retains the official place. Historical countbacks keep the entrant/team that actually scored the result.
2. Map historical substitute outcomes to the regular seat for future scenarios. F1 Lawson/Red Bull maps to Hadjar; Tsunoda/Racing Bulls maps to Lawson. Gresini replacements map to the absent regular Gresini rider in that session. The code explicitly maps the other observed substitutes. Wildcards without a regular seat are removed and the remaining classified places compacted. A regular rider absent without a substitute remains a non-scoring sampled outcome. This introduces uncertainty when injury recovery differs from the observed season.
3. Give recent weekends more weight, with a five-weekend half-life. For each simulated remainder, draw one vector of weekend weights from a Dirichlet distribution with concentration 15. This produces persistent form uncertainty across that simulated season.
4. Draw each future weekend from those weights. GP/Sprint/qualifying results from the same observed weekend stay linked, preserving empirical retirement and incident correlations. Ordinary F1 GPs draw from all twenty observed weekends. MotoGP draws from the nineteen complete linked GP/Sprint weekends; the Australian Sprint-only round affects current points but is not treated as a full future-weekend template.
5. Apply official points and countbacks. MotoGP substitute results from Somkiat Chantra at Motegi and Aleix Espargaró in Indonesia map to Joan Mir’s regular seat only for future-scenario sampling; their actual points remain with the named substitutes. Explicit confirmed absence overrides apply as documented in the latest calculation above; other remaining entries assume the regular grid.

## Mathematical eligibility

Maximum remaining points are calculated independently of simulation. Every listed entrant receives an upper bound assuming a start and maximum score in every remaining session, even when the simulation does not plan that entrant's participation.

If that maximum exceeds the current highest points total, the entrant is eligible on points; if lower, eliminated. Equality checks maximum possible future GP wins against current leader GP wins, with an unresolved boundary labelled for further countback. These are mathematical possibilities under the stated full-calendar/full-points assumption, not forecasts of attendance or performance. Constructor maximums use 43 GP points and 15 Sprint points per round; a team can win only one GP per round for countback.

## Validation and limits

The code checks entrant uniqueness, official scoring, session/standings arithmetic, F1 constructor/driver conservation, per-entrant point bounds, one champion or an explicit unresolved tie per trial, no simulated titles for mathematically eliminated entrants, and constructed tie-break cases. The integer mask used in countback has a dedicated regression check after an invariant caught a NumPy int16 sentinel overflow during development. No failed development run is reported as a completed calculation.

The partial-round check also confirms that points from an independently completed Sprint reconcile with the standings while a cancelled GP contributes neither points nor a sampled future-GP template.

Five rolling held-out GPs are checked against forecasts trained only on preceding weekends. Output records the multiclass winner Brier score and mean absolute race-points error. These are small-sample diagnostics of race forecasts; they do **not** establish championship calibration or prove that the model outperforms another forecast. There is no completed-championship backtest in this dataset.

Tracks are exchangeable; there is no track-specific pace forecast, weather model, explicit development trend, future grid penalty forecast, team-order model or medical forecast. The observed retirement/incident distribution and injury absences recur in sampled outcomes. A Dirichlet form draw expresses some uncertainty but does not repair missing scenarios or validate the half-life and concentration choices. Monte Carlo sampling error is much smaller than these structural uncertainties; the dashboard rounds displayed chances to whole percentages and groups values below 1%.

Future runs must refresh official inputs, review substitute mappings and calendar/rules changes, rerun at least 200,000 trials per championship, archive dated inputs/outputs, and repeat meaningful checks before publishing.

## 21 December 2026 run

- Model version: `weekend-bootstrap-1.0.11` (method unchanged).
- Inputs: `inputs-2026-12-21.json`; outputs: `outputs-2026-12-21.json`.
- Seeds: Formula 1 `20261221`; MotoGP `20261222`; 200,000 trials per championship.
- Both 2026 championships remain complete with zero remaining points. Final official standings, classifications and calendar status were rechecked; confirmed 2027 personnel announcements are news only and do not alter this settled-season calculation.
- All scoring, standings, point-bound, countback, constructor-conservation, partial-round and one-champion invariants must pass with zero unresolved simulated ties before publication.

## 19 October 2026 run

- Model version: `weekend-bootstrap-1.0.2` (method unchanged).
- Inputs: `inputs-2026-10-19.json`; outputs: `outputs-2026-10-19.json`.
- Seeds: Formula 1 `20261019`; MotoGP `20261020`; 200,000 trials per championship.
- The latest completed results and standings are unchanged because neither series raced after 12 October. Official calendars and upcoming timetables were rechecked; the Australian MotoGP schedule is now confirmed and converted from Phillip Island AEDT to Brisbane AEST.
- The regular MotoGP grid remains the future-entry assumption. Fermín Aldeguer's Australian participation was unconfirmed after his 14 October surgery, so the input records that uncertainty without inventing an absence or replacement.

## 26 October 2026 run

- Model version: `weekend-bootstrap-1.0.3`.
- Inputs: `inputs-2026-10-26.json`; outputs: `outputs-2026-10-26.json`.
- Seeds: Formula 1 `20261026`; MotoGP `20261027`; 200,000 trials per championship.
- Formula 1 adds its completed round 18. MotoGP adds the completed Australian Sprint to points, records the cancellation of the Sunday GP, and excludes that partial round from future full-weekend resampling.
- Maximum future points are 125 for an F1 driver and 148 for a MotoGP rider under the remaining full-points schedule. The run completed all arithmetic, point-bound, countback, partial-round and one-champion invariants with zero unresolved simulated ties.

