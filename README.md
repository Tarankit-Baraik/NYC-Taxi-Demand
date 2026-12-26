<a href="https://nyc-taxi-demand.vercel.app"><img src="docs/readme/banner.webp" width="100%" alt="Taxi. Where will New York need a taxi next? A 3-D map of New York's taxi zones at the busiest hour of 2025, Thursday, May 8, 6 pm. The taller a zone stands, the more pickups it has. Manhattan and the two airports tower over the rest."></a>

<div align="center">

# NYC Taxi Demand

**Hourly taxi forecasts for 259 New York zones, built from 48.7 million trip records.**<br>One hour ahead, they miss half as many trips as repeating last week does.

<a href="https://nyc-taxi-demand.vercel.app"><img src="docs/readme/button.webp" width="264" alt="Open the live dashboard"></a>

[Watch](#watch)   •   [Dashboard](#the-dashboard)   •   [The city](#the-city-in-2025)   •   [Results](#results)   •   [How it works](#how-it-works)   •   [Run it](#run-it)   •   [Docs](#docs)

</div>

<img src="docs/readme/strip-mon.svg" width="100%" alt="">

## Watch

<!--
  PROMO VIDEO: the space is reserved here.
  1. On github.com, open any issue or this file's editor and drag the MP4 (under 10 MB) into the text box.
  2. Copy the https://github.com/user-attachments/assets/... address it gives you.
  3. Replace the <a>...</a> line below with that address, alone on its line, with a blank line above and below.
  4. Delete docs/readme/promo.webp and the "promo" part of docs/readme/build.mjs, with backSeat and farSkyline in city.mjs.
-->

<a href="https://nyc-taxi-demand.vercel.app"><img src="docs/readme/promo.webp" width="100%" alt="The view from the back seat of a cab, with the skyline in the windscreen: the promo video stops here soon. Until then, take the live dashboard for a ride. Fare: free."></a>

<img src="docs/readme/strip-tue.svg" width="100%" alt="">

## The problem

New York keeps a weekly rhythm, so last week is a strong guess for this one. Three things break it.

<table>
<tr>
<td width="33%" align="center" valign="top"><img src="docs/readme/scene-holiday.webp" width="100%" alt="A lone cab passes a Christmas tree in the snow.">
<h3>Habit fails on holidays</h3>
On Christmas Day, repeating last week misses by 162% of trips. The one-hour forecast misses by 28%.
<br></td>
<td width="33%" align="center" valign="top"><img src="docs/readme/scene-broken.webp" width="100%" alt="A cracked taxi meter shows a real record from the data: 397,994 miles.">
<h3>One record in nine looks broken</h3>
Most of them are real rides with a bad distance or fare. Delete the record and the rider disappears too.
<br></td>
<td width="33%" align="center" valign="top"><img src="docs/readme/scene-quiet.webp" width="100%" alt="A taxi stand on a street of dark houses, with nobody waiting.">
<h3>Most of the map is quiet</h3>
Ten zones hold 34% of all pickups, while 39% of zone-hours have none at all.
<br></td>
</tr>
</table>

<img src="docs/readme/strip-wed.svg" width="100%" alt="">

## The dashboard

<a href="https://nyc-taxi-demand.vercel.app"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/preview-still.webp">
  <img src="docs/readme/preview.webp" width="100%" alt="The dashboard plays Thursday, May 8, 2025 hour by hour. Zones rise and fall with their pickups, up to 13,778 across the city at 6 pm.">
</picture></a>

<div align="center"><sub>Thursday, May 8, hour by hour. At 6 pm it reaches 13,778 pickups, the most in any hour of 2025.</sub></div>

<br>

<table>
<tr>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app"><img src="docs/readme/sign-map.webp" width="200" alt="Map"></a><br><br>
Replay any hour of 2025. Switch between pickups, the forecast and its error.
<br><br></td>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app/patterns/"><img src="docs/readme/sign-patterns.webp" width="200" alt="Patterns"></a><br><br>
See when and where the city rides, which routes are strongest and what holidays change.
<br><br></td>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app/records/"><img src="docs/readme/sign-records.webp" width="200" alt="Records"></a><br><br>
Follow twelve checks that find refunds, lost distances and fares that don't match the meter.
<br><br></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app/model/"><img src="docs/readme/sign-model.webp" width="200" alt="Model"></a><br><br>
Rewrite the last hour or make it a holiday, and watch the forecast change its mind.
<br><br></td>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app/forecast/"><img src="docs/readme/sign-forecast.webp" width="200" alt="Forecast"></a><br><br>
Follow one zone through two unseen months, with an 80% range around every hour.
<br><br></td>
<td width="33%" align="center" valign="top"><br>
<a href="https://nyc-taxi-demand.vercel.app/method/"><img src="docs/readme/sign-method.webp" width="200" alt="Method"></a><br><br>
Take the road from raw receipts to the map, with every known blind spot on the way.
<br><br></td>
</tr>
</table>

<table>
<tr>
<td width="50%" align="center" valign="top"><b>Christmas leaves a gap in the skyline</b><br><br>
<a href="https://nyc-taxi-demand.vercel.app/#year"><img src="docs/readme/shot-year.webp" width="100%" alt="The year as a skyline: every day of 2025 is a building, as tall as its pickups. July 4, Thanksgiving and Christmas stand low."></a></td>
<td width="50%" align="center" valign="top"><b>The forecast notices Thanksgiving, last week can't</b><br><br>
<a href="https://nyc-taxi-demand.vercel.app/forecast/#explorer"><img src="docs/readme/shot-forecast.webp" width="100%" alt="Midtown Center from November 24 to 30. The forecast follows the real pickups down on Thanksgiving, while last week's value stays far too high."></a></td>
</tr>
<tr>
<td width="50%" align="center" valign="top"><b>Thursday at 6 pm is the peak of the week</b><br><br>
<a href="https://nyc-taxi-demand.vercel.app/patterns/#week"><img src="docs/readme/shot-patterns.webp" width="100%" alt="Heatmap of average pickups by weekday and hour. Thursday at 6 pm is the busiest, with 10,610."></a></td>
<td width="50%" align="center" valign="top"><b>The strongest routes are short hops</b><br><br>
<a href="https://nyc-taxi-demand.vercel.app/patterns/#routes"><img src="docs/readme/shot-routes.webp" width="100%" alt="Map of the strongest routes as arcs, most of them on the Upper East Side and in Midtown, next to a list of trips a day."></a></td>
</tr>
</table>

<img src="docs/readme/strip-thu.svg" width="100%" alt="">

## The city in 2025

**What 47.6 million pickups say**

<img src="docs/readme/receipt.webp" width="320" align="right" alt="A taxi receipt for the average ride of 2025: 3.4 miles and 17 minutes. Fare $19.60, tip $4.31, congestion charges $2.87, extras $1.02, improvement surcharge $0.97, tolls $0.59, state tax $0.49, airport fee $0.14, total $30.01.">

- **Thursday at 6 pm is the peak.** An average one brings 10,610 pickups. An average day brings 130,000.
- **Weekends are not busier, they are later.** Daily totals match workdays, but from midnight to 5 am demand is five times higher.
- **Holidays empty the streets.** Christmas Day loses 61% of its usual pickups, Thanksgiving 41% and July 4 36%.
- **Manhattan holds 86% of pickups.** Queens has 9% and Brooklyn 4%. Fifty zones hold 90%.
- **Most rides are short.** Half are under 2 miles and 14 minutes, and the strongest routes link neighbours on the Upper East Side.
- **By 3 pm the city crawls.** Weekday cabs average 9.8 mph, against 21.9 at 4 am. JFK to Midtown takes 72 minutes instead of 29.
- **One ride in four is booked in an app.** 18% of those records carry a negative fare.
- **The routine is strong.** One average per zone, weekday and hour explains 94% of the year's ups and downs.
- **Zones keep four kinds of hours.** Business-day zones hold 53% of pickups, evenings and arrivals 34%, nightlife 7% and the morning commute 5%.

<br clear="right">

<details>
<summary><b>Five times the city broke its habit</b></summary>

<br>

| When | Where | Usual pickups | That hour |
|---|---|---:|---:|
| Tuesday, January 14, 5 pm. A trade show closes at the Javits Center | West Chelsea and Hudson Yards | 221 | **423** |
| Tuesday, September 23, 6 pm. World leaders meet at the UN and streets close | Midtown Center | 680 | **130** |
| Sunday, November 30, 8 pm. Everyone flies home after Thanksgiving | LaGuardia Airport | 227 | **406** |
| Sunday, December 14, 1 am. Saturday night runs late | East Village | 660 | **859** |
| Thursday, December 25, noon. Christmas Day | Upper East Side South | 503 | **137** |

</details>

<img src="docs/readme/strip-fri.svg" width="100%" alt="">

## Results

The scores come from November and December 2025. The model never trained on those months, and no setting was chosen from them.

<img src="docs/readme/results.webp" width="100%" alt="Trips missed, lower is better. One hour ahead: this model 15.8%, best simple rival 19.2%, same hour last week 30.9%, a perfect forecast 9.9%. One day ahead: this model 20.6%, four-week average 26.5%, same hour last week 30.9%. Demand forecast error in trips: non-trips removed 9.91, raw records 10.06, all flagged records removed 11.77. Fare model, average miss: clean trips $2.80, raw records $9.76.">

- **Half the error.** One hour ahead, the model cuts missed trips by 49% and RMSE by 57% against repeating last week.
- **Fewer riders left at the curb.** Send one cab per rider to where each forecast says. Of every 100 riders, 7.4 find no cab, against 11.4 with last week's numbers.
- **Cleaning is not always good.** For demand, strict cleaning deletes real pickups and raises the error by 17%. For fares, it cuts the average miss from $9.76 to $2.80.
- **Chance sets a floor.** Riders arrive at random, so even a perfect forecast would miss about 9.9% of trips. That is an estimate.

<details>
<summary><b>All the numbers</b></summary>

<br>

**Overall score.** Tested on 259 zones and 1,463 hours the model never trained on. Lower is better, and bias is best near zero.

| Forecast | RMSE | MAE | WAPE | sMAPE | Bias |
|---|---:|---:|---:|---:|---:|
| Same hour last week | 22.84 | 6.78 | 30.9% | 63.4% | +4.5% |
| 24 hours ahead | 13.98 | 4.53 | 20.6% | 53.0% | +1.7% |
| **1 hour ahead** | **9.91** | **3.46** | **15.8%** | **49.9%** | **+0.5%** |

- **MAE** is the average miss, in pickups per zone and hour. **RMSE** is the same idea, but big misses count more.
- **WAPE** adds up every miss and divides by all pickups. This page calls it "trips missed".
- **sMAPE** looks harsh because 39% of zone-hours are empty, and there a small miss counts as a total failure.
- **Bias** shows the lean. At +4.5%, last week's numbers promise too many riders.

**Where and when it misses.** Busy places are easiest, because large counts are steadier. A score can pass 100%: on Christmas Day, last week's numbers forecast more than twice the riders who came.

| Trips missed (WAPE) | Same hour last week | 24 hours ahead | 1 hour ahead |
|---|---:|---:|---:|
| Busy zones, 50+ pickups an hour | 27.0% | 17.3% | **12.4%** |
| Medium zones, 5 to 50 | 40.1% | 27.8% | **23.0%** |
| Quiet zones, under 5 | 84.6% | 67.3% | **63.2%** |
| Manhattan | 27.5% | 17.7% | **12.8%** |
| Queens | 71.1% | 55.2% | **51.1%** |
| Brooklyn | 63.9% | 47.7% | **42.3%** |
| Bronx | 90.8% | 72.3% | **68.9%** |
| Airports | 33.4% | 23.7% | **18.6%** |
| Ordinary days | 29.2% | 19.9% | **15.5%** |
| Federal holidays | 79.0% | 39.7% | **22.7%** |
| Thanksgiving | 99.7% | 49.3% | **26.2%** |
| Christmas Day | 161.7% | 58.9% | **27.7%** |

**Against simple guesses.** A model is only worth it if it beats them. This one misses 18% fewer trips than the best rival.

| Rivals, one hour ahead | Trips missed (WAPE) |
|---|---:|
| Same hour last week | 30.9% |
| Same hour yesterday | 30.8% |
| Average of four weeks | 26.5% |
| The hour before | 26.1% |
| Linear Poisson model, same inputs | 19.3% |
| Average of four weeks, scaled to the last hour | 19.2% |
| **This model** | **15.8%** |
| A perfect forecast, if arrivals are Poisson | 9.9% |

**How honest the range is.** Each forecast comes with a low and a high value, meant to hold the real count 80% of the time. Below 80% means the range is too narrow.

| The 80% range covers | 1 hour ahead | 24 hours ahead |
|---|---:|---:|
| All test hours | 79.0% | 78.0% |
| Busy zones | 77.5% | 72.9% |
| Federal holidays | 75.6% | 71.5% |

**Cleaning and demand.** The same model, trained on three versions of the data. An interval that stays clear of zero points to a real difference.

| Demand model trained on | RMSE | Change against raw data (95% interval) |
|---|---:|---:|
| Raw records | 10.06 | |
| All 10.8% flagged records removed | 11.77 | +1.70 (+1.29 to +2.12) |
| **Only records that are not trips removed** | **9.91** | −0.16 (−0.24 to −0.08) |

**Cleaning and fares.** A simple fare formula, scored on 149,717 trips from November and December. Fitted on raw records it charges 2 cents a mile, and on valid trips $2.99.

| Fare model fitted on | Average miss | Within $5 |
|---|---:|---:|
| Raw records | $9.76 | 34% |
| The first version's cleaning rules | $9.62 | 32% |
| **Valid trips only** | **$2.80** | **89%** |

- **Light cleaning is close to neutral.** Its small gain disappears when forecasts are scored against raw counts.
- **Stable over time.** In a monthly rolling backtest from April to December, WAPE stays between 14.4% and 16.3%.
- **The range is honest, not perfect.** It is too narrow in busy zones and on holidays.

Every caveat is in the [model card](docs/MODEL_CARD.md). The raw values are in [`web/public/data/`](web/public/data).

</details>

## What it corrected

The project began as six notebooks. Rebuilding them overturned four of their conclusions:

| The first version said | The corrected answer |
|---|---|
| 43.9 million trips are left after cleaning | **47.6 million pickups.** The old rules threw out every negative fare, but about 2 million of those were app-booked rides that took place |
| Distance explains 1.1% of fare variance | **86%.** A few impossible records, such as a 397,994-mile trip, broke the first fit |
| Demand rose 7.6% from November to December | **It fell 0.4%.** That negative-fare quirk stopped in December, so the old rules deleted fewer trips and invented a boom |
| Over 90% of airport trips are anomalies | **About 3% at JFK.** Long trips are normal there, so each one is now compared with its own route |

The [EDA audit](docs/EDA_AUDIT.md) lists everything that was kept, corrected or removed.

<img src="docs/readme/strip-sat.svg" width="100%" alt="">

## How it works

```mermaid
flowchart LR
  A["TLC trip records<br/>48.7M rows, 12 files"] --> B["Data contract<br/>and 12 checks"] --> C[("Demand grid<br/>263 zones × 8,760 hours")]
  C --> D["27 inputs known<br/>before the hour"] --> E["XGBoost<br/>1 and 24 hours ahead"] --> F["Validated JSON,<br/>static dashboard"]
  %% Invisible node: keeps the last box clear of the zoom buttons GitHub draws on diagrams.
  F ~~~ G["zoom"]
  classDef key fill:#ffdf00,stroke:#b57800,color:#000000
  class E,F key
  style G fill:transparent,stroke:transparent,color:transparent
```

<table>
<tr><th>Layer</th><th>Built with</th><th>Role</th></tr>
<tr>
<td><b>Data</b></td>
<td nowrap><img src="https://cdn.simpleicons.org/duckdb/C48600" width="20" align="absmiddle" alt="">&nbsp;DuckDB<br><img src="https://cdn.simpleicons.org/pandas/C48600" width="20" align="absmiddle" alt="">&nbsp;pandas</td>
<td>Streams the raw files, so they never have to fit in memory. A missing column or unknown zone stops the run</td>
</tr>
<tr>
<td><b>Detection</b></td>
<td nowrap><img src="https://cdn.simpleicons.org/scikitlearn/C48600" width="20" align="absmiddle" alt="">&nbsp;scikit-learn</td>
<td>Physical rules, a meter check and an Isolation Forest that compares each trip with its own route</td>
</tr>
<tr>
<td><b>Forecast</b></td>
<td nowrap><img src="docs/readme/xgboost.svg" width="20" align="absmiddle" alt="">&nbsp;XGBoost</td>
<td>Poisson trees for counts, and quantile models calibrated to an 80% range</td>
</tr>
<tr>
<td><b>Web</b></td>
<td nowrap><img src="https://cdn.simpleicons.org/typescript/C48600" width="20" align="absmiddle" alt="">&nbsp;TypeScript&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<br><img src="https://cdn.simpleicons.org/apacheecharts/C48600" width="20" align="absmiddle" alt="">&nbsp;ECharts<br><img src="https://cdn.simpleicons.org/vite/C48600" width="20" align="absmiddle" alt="">&nbsp;Vite</td>
<td>The 3-D city is plain canvas. No framework and no server</td>
</tr>
<tr>
<td><b>Delivery</b></td>
<td nowrap><img src="https://cdn.simpleicons.org/githubactions/C48600" width="20" align="absmiddle" alt="">&nbsp;GitHub CI<br><img src="https://cdn.simpleicons.org/vercel/C48600" width="20" align="absmiddle" alt="">&nbsp;Vercel</td>
<td>Python tests, plus every page and control in Chrome, Firefox and Safari's engine</td>
</tr>
</table>

**Why trust the numbers**

- **No peeking.** A test rewrites all data after a given moment and checks that no earlier model input moves.
- **The detector is tested.** It finds 84% of planted errors while flagging 3.1% of trips. The original rule finds 58% and flags 15.5%.
- **Claims carry intervals.** Model differences use a bootstrap over whole days. Demand tests report effect sizes and Holm-adjusted p-values.
- **Results repeat.** Two full runs from the raw files gave identical forecasts and scores.

<details>
<summary><b>The model: 27 clues, 1,373 trees, one exam</b></summary>

<br>

| Part of 2025 | Job |
|---|---|
| January 8 to September 30 | Train. The first week only supplies past values |
| October 1 to 15 | Tune: twelve sets of settings compete, the lowest error wins |
| October 16 to 31 | Calibrate the 80% range for busy, medium and quiet zones |
| November 1 to December 31 | Test. Every headline score comes from here |

| Clues | Count |
|---|---:|
| Pickups one hour, two hours and one day ago | 3 |
| The same hour one week ago, two weeks ago, and the average of four | 3 |
| Average and swing over three hours, a day and a week | 6 |
| Zones next door | 1 |
| The whole city: its level now, and against last week | 2 |
| Clock and calendar: hour, weekday, weekend, holidays | 7 |
| The place: usual level, position, Manhattan, airport | 5 |

- The four-week average of the same hour and the pickups one hour ago do most of the work.
- The clock and calendar matter most as a group. Without them the tuning error rises from 9.35 to 10.18.
- The one-hour model has 1,373 small trees, the one-day model 305. One hour for the whole city takes 9 ms.
- The month is left out on purpose. The model trains on January to September, so it would meet November for the first time in the test, and adding the month raised the tuning error.
- The two clock-change hours are left out of training and scoring.

</details>

<details>
<summary><b>The records: twelve checks and what they found</b></summary>

<br>

| Check | Records | Still a pickup? |
|---|---:|:---:|
| Negative fare | 1,935,680 | Yes |
| No distance recorded | 1,014,114 | Yes |
| Refund copy of another trip | 716,860 | **No** |
| No drop-off time | 530,742 | Yes |
| Unusual distance for the route | 345,658 | Yes |
| No distance and under a minute | 338,639 | **No** |
| Fare does not match the meter | 209,558 | Yes |
| Unusual time for the route | 116,113 | Yes |
| Longer than 4 hours | 15,766 | Yes |
| Zero fare or over $500 | 14,052 | Yes |
| Faster than 80 mph | 11,370 | Yes |
| Over 100 miles | 2,618 | Yes |
| **Valid** | **43,471,403** | **Yes** |

Each record counts once, under the first check it fails. The source holds 48.7 million records.

| Detector, tested on planted errors | Errors found | Correct flags | Trips flagged |
|---|---:|---:|---:|
| The first version's rule | 58% | 7.5% | 15.5% |
| Physical rules only | 8% | 100% | 0.2% |
| Rules and meter check | 36% | 61% | 1.2% |
| **Rules, meter check and Isolation Forest** | **84%** | **54%** | **3.1%** |

</details>

## Run it

The results are in the repository, so the dashboard needs only Node 20.19 or newer:

```bash
git clone https://github.com/Tarankit-Baraik/NYC-Taxi-Demand.git
cd NYC-Taxi-Demand/web
npm install
npm run dev
```

Open http://localhost:5173.

<details>
<summary><b>Rebuild every result from the raw files</b></summary>

<br>

Needs Python 3.12 or newer, 4 GB of free memory and 1 GB of disk, plus up to 2 GB while it runs. From the repository's root folder:

```bash
pip install -e ".[dev]" -c requirements.lock
python -m taxi.pipeline
```

This downloads the data and rebuilds everything in about 16 minutes on a laptop with an RTX 3050 GPU. Without an NVIDIA GPU it uses the CPU, which is slower and may shift the last digits.

To restart from a later stage, add `--from` with `data`, `anomaly`, `forecast`, `explore` or `export`:

```bash
python -m taxi.pipeline --from forecast
```

</details>

<details>
<summary><b>Run the tests</b></summary>

<br>

From the root folder, for the data contract, leakage, splits, metrics and every committed JSON file:

```bash
pytest
```

From `web/`, for every page and control in Chrome, Firefox and Safari's engine:

```bash
npm run build
npx playwright install firefox webkit
npm test
```

</details>

## Docs

| Read | For |
|---|---|
| [Model card](docs/MODEL_CARD.md) | The data split, the model, results by segment and known limits |
| [EDA audit](docs/EDA_AUDIT.md) | What was kept, corrected or removed from the first version, and why |
| [Notebook](notebooks/nyc_taxi_2025.ipynb) | The whole analysis, step by step |

<details>
<summary><b>Repository map</b></summary>

<br>

| Path | Purpose |
|---|---|
| `src/taxi/pipeline.py` | Runs every stage: data, anomaly, forecast, explore, export |
| `src/taxi/ingest.py`, `contract.py` | Download and cache the source files; stop on anything unexpected |
| `src/taxi/anomaly.py`, `score.py`, `sql/` | Classify every trip as valid, corrupt or not a trip |
| `src/taxi/grid.py`, `features.py`, `split.py` | Zone-hour grid, leakage-free inputs, chronological split |
| `src/taxi/train.py`, `forecast.py`, `evaluate.py` | Fitting, parameter search, calibration, scores and intervals |
| `src/taxi/stats.py`, `explore.py` | Demand patterns, tests, the fare check and extra dashboard views |
| `schemas/`, `src/taxi/export.py` | The JSON Schemas, and the export that must pass them |
| `web/` | The dashboard: six pages in TypeScript, and its browser tests |
| `tests/` | Python tests |
| `docs/readme/` | This page's images. `build.mjs` rebuilds them from the project's data, `city.mjs` draws the cabs and the city |

</details>

## Limits

- **Pickups are not demand.** People who gave up waiting are not recorded.
- **One year of data** can't separate a season from a one-off change. The model had never trained on a Thanksgiving or a Christmas.
- **The test months were seen during development.** They were scored several times while the code was being built. No setting was chosen from those scores, but it was not a single untouched look.
- **Anomaly flags mean "suspected".** The source has no confirmed labels, and the detector's scores depend on the errors planted by the author.
- **Quiet zones stay hard.** Most have no pickup in a typical hour, so their relative error is large.
- **The cleaning comparison leans slightly** towards light cleaning, because the settings were tuned on that data.
- **A live forecast would need a direct feed.** TLC publishes its records weeks late.

**Next stops:** weather and events, more years, a live feed, app rides that yellow cabs never see, and wider ranges on unusual days.

<br>

<img src="docs/readme/strip-sun.svg" width="100%" alt="">

<div align="center">
<sub>The checkered roads on this page are data: an average week of 2025, Monday to Sunday, one day per road. Each road runs from midnight to midnight, stronger colour for more pickups. Along the way: Midtown, the Brooklyn Bridge, brownstones, Times Square, Central Park, the East Village and the airport.<br>Data: <a href="https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page">NYC Taxi and Limousine Commission trip records</a>, 2025. An independent project, not affiliated with the City of New York.</sub>
</div>
