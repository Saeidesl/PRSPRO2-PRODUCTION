# PMS UI and Performance Audit

- Generated: 2026-12-10T18:30:45.608Z
- Base URL: http://127.0.0.1:4173/PRSPRO2/
- Mode: authenticated-read-only
- Overall: **needs-attention**

## Summary

| Metric | Result |
|---|---:|
| requestedRoutes | 20 |
| loadedRoutes | 20 |
| permissionDeniedRoutes | 0 |
| failedRoutes | 0 |
| mobileRoutesWithHorizontalOverflow | 0 |
| visibleFormsInventoried | 12 |
| dynamicFormsInventoried | 11 |
| formOpenersChecked | 13 |
| visibleButtonsInventoried | 152 |
| visibleInputsAndControlsInventoried | 47 |
| networkRequestsMeasured | 345 |
| procurementApiRequestsMeasured | 9 |
| procurementApiFailedRequests | 0 |
| procurementDiagnosticEndpointsMeasured | 5 |
| failedNetworkRequests | 0 |
| consoleErrors | 0 |
| pageErrors | 0 |
| safeButtonChecks | 12 |
| failedSafeButtonChecks | 2 |
| formSubmissionsExecuted | 0 |

## Routes

| Route | Status | Ready ms | Settled ms | Forms | Buttons | Controls | Mobile overflow |
|---|---|---:|---:|---:|---:|---:|---|
| dashboard | loaded | 2931 | 5590 | 0 | 4 | 2 | no |
| projects | loaded | 4393 | 7051 | 0 | 1 | 2 | no |
| project-detail | loaded | 3389 | 6046 | 0 | 2 | 0 | no |
| print-design | loaded | 2883 | 5544 | 1 | 17 | 7 | no |
| print-output | loaded | 2911 | 5568 | 0 | 2 | 6 | no |
| events | loaded | 4408 | 7062 | 0 | 5 | 2 | no |
| workflows | loaded | 3904 | 6561 | 0 | 1 | 2 | no |
| project-statuses | loaded | 4904 | 7562 | 0 | 1 | 1 | no |
| event-types | loaded | 3378 | 6044 | 0 | 85 | 1 | no |
| information-types | loaded | 3883 | 6538 | 0 | 1 | 1 | no |
| procurement | loaded | 3378 | 24546 | 0 | 9 | 0 | no |
| attachments | loaded | 4890 | 7547 | 0 | 1 | 1 | no |
| reports | loaded | 2374 | 5035 | 0 | 8 | 12 | no |
| users | loaded | 4390 | 7045 | 0 | 1 | 1 | no |
| departments | loaded | 2398 | 5056 | 0 | 8 | 1 | no |
| roles | loaded | 3380 | 6037 | 0 | 1 | 1 | no |
| permissions | loaded | 4383 | 7037 | 0 | 0 | 1 | no |
| audit | loaded | 3882 | 6539 | 0 | 1 | 1 | no |
| settings | loaded | 3887 | 6544 | 0 | 1 | 3 | no |
| admin | loaded | 3380 | 6037 | 0 | 3 | 2 | no |

## Procurement backend diagnostics

- Measured at: 2026-12-10T18:33:17.318Z
- Captured endpoints: 5

| Endpoint | Browser | Backend | Repository / sheet details |
|---|---:|---:|---|
| /procurement/reports | 4765 ms | 3378 ms | /د/س/ت/ر/س/ی/ /1/9/5/8/ /// /ر/و/ت/ر/ /1/4/2/0/ /// /S/h/e/e/t/s/:/ /g/e/t/A/l/l/:/9/5/2/m/s/×/1/,/ /f/i/n/d/B/y/I/d/:/4/4/0/m/s/×/1/,/ /g/e/t/A/l/l/:/4/3/8/m/s/×/1/ |
| /procurement/orders | 3327 ms | 1749 ms | /د/س/ت/ر/س/ی/ /1/2/2/6/ /// /ر/و/ت/ر/ /5/2/3/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/4/1/1/m/s/×/1/,/ /f/i/n/d/B/y/I/d/:/3/5/4/m/s/×/1/,/ /g/e/t/S/h/e/e/t/:/2/4/4/m/s/×/2/ |
| /procurement/needs | 3735 ms | 2146 ms | /د/س/ت/ر/س/ی/ /1/5/2/6/ /// /ر/و/ت/ر/ /6/2/0/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/5/0/5/m/s/×/1/,/ /g/e/t/A/l/l/:/4/3/8/m/s/×/1/,/ /g/e/t/H/e/a/d/e/r/s/:/2/7/9/m/s/×/1/ |
| /procurement/dashboard | 2718 ms | 1626 ms | /د/س/ت/ر/س/ی/ /1/1/6/1/ /// /ر/و/ت/ر/ /4/6/4/ /// /S/h/e/e/t/s/:/ /g/e/t/A/l/l/:/4/7/2/m/s/×/1/,/ /g/e/t/H/e/a/d/e/r/s/:/3/8/2/m/s/×/1/,/ /f/i/n/d/B/y/I/d/:/3/1/0/m/s/×/1/ |
| /procurement/workspace | 3142 ms | 2069 ms | /د/س/ت/ر/س/ی/ /1/2/2/6/ /// /ر/و/ت/ر/ /8/4/3/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/4/1/0/m/s/×/1/,/ /g/e/t/A/l/l/:/2/9/1/m/s/×/1/,/ /g/e/t/A/l/l/:/2/5/8/m/s/×/1/ |

## Coverage gaps

- print-design: 1 submit control(s) inventoried but not submitted by the safe audit.

## Safety

- No form was submitted.
- Potentially destructive or data-changing buttons were not clicked.
- This report is an inventory/performance smoke test, not proof that every business workflow is functionally correct.
