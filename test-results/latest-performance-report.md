# PMS UI and Performance Audit

- Generated: 2026-12-10T18:01:01.228Z
- Base URL: http://127.0.0.1:4173/PRSPRO2/
- Mode: authenticated-read-only
- Overall: **authentication-failed**

## Summary

| Metric | Result |
|---|---:|
| requestedRoutes | 1 |
| loadedRoutes | 1 |
| permissionDeniedRoutes | 0 |
| failedRoutes | 0 |
| mobileRoutesWithHorizontalOverflow | 0 |
| visibleFormsInventoried | 0 |
| dynamicFormsInventoried | 0 |
| formOpenersChecked | 0 |
| visibleButtonsInventoried | 0 |
| visibleInputsAndControlsInventoried | 0 |
| networkRequestsMeasured | 5 |
| procurementApiRequestsMeasured | 0 |
| procurementApiFailedRequests | 0 |
| procurementDiagnosticEndpointsMeasured | 0 |
| failedNetworkRequests | 0 |
| consoleErrors | 0 |
| pageErrors | 0 |
| safeButtonChecks | 0 |
| failedSafeButtonChecks | 0 |
| formSubmissionsExecuted | 0 |

## Routes

| Route | Status | Ready ms | Settled ms | Forms | Buttons | Controls | Mobile overflow |
|---|---|---:|---:|---:|---:|---:|---|
| login | loaded | 8137 | 10796 | 0 | 0 | 0 | no |

## Coverage gaps

- Login failed with test credentials; protected-page audit was not completed. UI message: No visible error message appeared before the login timeout.

## Safety

- No form was submitted.
- Potentially destructive or data-changing buttons were not clicked.
- This report is an inventory/performance smoke test, not proof that every business workflow is functionally correct.
