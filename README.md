# 146 - Returns Radar

> Estimate the lower Wilson confidence bound for product returns.

**Author:** Girish Vuyyuru | **License:** MIT | **Type:** local browser prototype

## Business problem

Commerce and product teams need to distinguish a noisy observed return rate from evidence of a sustained product-quality issue.

## Solution

Returns Radar shows observed return rate, sample size, and the lower Wilson confidence bound as a conservative companion metric.

## Technology stack

- HTML and CSS for the dashboard and responsive layout
- Vanilla JavaScript for input handling, state, and calculations
- SVG for the live event-history chart
- Node.js for the calculation and simulated-DOM checks

## Architecture

The browser UI and event handlers live in index.html. The deterministic scoring routine is kept in engine.js so it can be checked independently and reused by the page. Manual entries, the bundled CSV, and synthetic replay pass through the same scoring path. The page keeps session data in memory, updates metric cards, SVG, and event history, and exports the current log as CSV. No network service is required.

## Model and interpretation

The interval is an illustrative 95% Wilson lower bound. It does not adjust for cohorts, seasonality, return windows, or product mix.

Inputs: orders, returns.
Displayed metrics: Rate %, Sample size, Lower bound %.
Illustrative review threshold: lower bound above 10%.

## Installation and use

1. Download or clone this repository.
2. Open index.html in Microsoft Edge (or another modern browser). There is no package installation or build step.
3. Try the manual example after Reset: 500, 20.
4. Import sample.csv to replace the current session, or use Start replay to watch synthetic events arrive.
5. Use Stress test to reproduce an alert: 500, 105. Suggested follow-up: Inspect product quality and return reasons.

The CSV importer expects the header in sample.csv and plain numeric rows. Import replaces the current session. Export includes the event inputs and calculated metrics.

## Screenshots

### Overview

![Dashboard overview](overview.png)

### Stress scenario alert

![Dashboard stress alert](alert.png)

## Tests

Requires Node.js 18 or newer. From this project directory, run:

    node test.js
    node check.cjs

The first command checks scoring behavior and edge cases. The second exercises the page controller with a simulated DOM.

## Limitations

- Sample and replay readings are synthetic; no live feeds, accounts, or external services are connected.
- Thresholds and model assumptions are illustrative and should be validated against domain requirements before operational use.
- The dashboard is an analytical prototype, not an automated decision or production monitoring system.

## Author and license

Created by Girish Vuyyuru. Distributed under the MIT License; see LICENSE.
