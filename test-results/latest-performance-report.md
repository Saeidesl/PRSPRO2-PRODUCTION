# PMS UI and Performance Audit

- Generated: 2026-11-30T19:21:15.026Z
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
| visibleButtonsInventoried | 196 |
| visibleInputsAndControlsInventoried | 47 |
| networkRequestsMeasured | 337 |
| procurementApiRequestsMeasured | 7 |
| procurementApiFailedRequests | 0 |
| procurementDiagnosticEndpointsMeasured | 5 |
| failedNetworkRequests | 0 |
| consoleErrors | 0 |
| pageErrors | 0 |
| safeButtonChecks | 12 |
| failedSafeButtonChecks | 1 |
| formSubmissionsExecuted | 0 |

## Routes

| Route | Status | Ready ms | Settled ms | Forms | Buttons | Controls | Mobile overflow |
|---|---|---:|---:|---:|---:|---:|---|
| dashboard | loaded | 5448 | 8109 | 0 | 4 | 2 | no |
| projects | loaded | 3416 | 6073 | 0 | 1 | 2 | no |
| project-detail | loaded | 3900 | 6557 | 0 | 2 | 0 | no |
| print-design | loaded | 3390 | 6046 | 1 | 17 | 7 | no |
| print-output | loaded | 2889 | 5547 | 0 | 2 | 6 | no |
| events | loaded | 4417 | 7074 | 0 | 5 | 2 | no |
| workflows | loaded | 3418 | 6076 | 0 | 1 | 2 | no |
| project-statuses | loaded | 4908 | 7566 | 0 | 1 | 1 | no |
| event-types | loaded | 3383 | 6048 | 0 | 85 | 1 | no |
| information-types | loaded | 3387 | 6046 | 0 | 1 | 1 | no |
| procurement | loaded | 3891 | 34313 | 0 | 9 | 0 | no |
| attachments | loaded | 4398 | 7055 | 0 | 1 | 1 | no |
| reports | loaded | 5893 | 8553 | 0 | 8 | 12 | no |
| users | loaded | 4389 | 7047 | 0 | 25 | 1 | no |
| departments | loaded | 4412 | 7068 | 0 | 8 | 1 | no |
| roles | loaded | 4892 | 7548 | 0 | 21 | 1 | no |
| permissions | loaded | 3897 | 6554 | 0 | 0 | 1 | no |
| audit | loaded | 5407 | 8064 | 0 | 1 | 1 | no |
| settings | loaded | 4403 | 7059 | 0 | 1 | 3 | no |
| admin | loaded | 5399 | 8057 | 0 | 3 | 2 | no |

## Procurement backend diagnostics

- Measured at: 2026-11-30T19:24:07.734Z
- Captured endpoints: 5

| Endpoint | Browser | Backend | Repository / sheet details |
|---|---:|---:|---|
| /procurement/reports | 4943 ms | 2979 ms | /د/س/ت/ر/س/ی/ /1/4/7/6/ /// /ر/و/ت/ر/ /1/5/0/3/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/5/4/0/m/s/×/1/,/ /f/i/n/d/B/y/I/d/:/4/1/3/m/s/×/1/,/ /g/e/t/H/e/a/d/e/r/s/:/4/0/8/m/s/×/1/ |
| /procurement/orders | 3496 ms | 1998 ms | /د/س/ت/ر/س/ی/ /1/3/9/1/ /// /ر/و/ت/ر/ /6/0/7/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/5/9/4/m/s/×/1/,/ /g/e/t/S/h/e/e/t/:/3/8/0/m/s/×/2/,/ /g/e/t/S/p/r/e/a/d/s/h/e/e/t/:/3/7/8/m/s/×/1/ |
| /procurement/needs | 3823 ms | 2155 ms | /د/س/ت/ر/س/ی/ /1/5/8/9/ /// /ر/و/ت/ر/ /5/6/4/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/7/8/8/m/s/×/1/,/ /g/e/t/A/l/l/:/2/9/2/m/s/×/1/,/ /g/e/t/S/h/e/e/t/:/2/6/0/m/s/×/2/ |
| /procurement/dashboard | 6609 ms | 4848 ms | /د/س/ت/ر/س/ی/ /3/2/5/9/ /// /ر/و/ت/ر/ /1/5/8/9/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/1/7/4/6/m/s/×/1/,/ /g/e/t/H/e/a/d/e/r/s/:/1/1/1/6/m/s/×/1/,/ /g/e/t/A/l/l/:/9/2/1/m/s/×/1/ |
| /procurement/workspace | 5061 ms | 2577 ms | /د/س/ت/ر/س/ی/ /1/5/7/4/ /// /ر/و/ت/ر/ /1/0/0/3/ /// /S/h/e/e/t/s/:/ /f/i/n/d/B/y/I/d/:/4/1/5/m/s/×/1/,/ /g/e/t/A/l/l/:/3/8/9/m/s/×/1/,/ /f/i/n/d/B/y/I/d/:/2/8/4/m/s/×/1/ |

## Coverage gaps

- print-design: 1 submit control(s) inventoried but not submitted by the safe audit.

## Safety

- No form was submitted.
- Potentially destructive or data-changing buttons were not clicked.
- This report is an inventory/performance smoke test, not proof that every business workflow is functionally correct.
