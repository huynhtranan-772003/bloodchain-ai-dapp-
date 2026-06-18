# System Test Cases

This document details the 10 test scenarios evaluated in the **BloodChain AI** project to assess the accuracy of the AI Agent clinical screening ruleset and the security/anti-tampering mechanisms of the Blockchain ledger.

---

## 1. Automated Screening Functionality Testing (AI Agent Core)

The AI Agent calculates a donor Health Score (out of 100) and classifies the results:
- **Eligible**: Score between 85-100, with no critical failures. The system allows digital signing and committing the data on-chain.
- **Deferred**: Score between 60-84, with only warnings. Requires further clinical physical examination.
- **Rejected**: Score < 60 or at least one critical failure. The system blocks transaction signing.

### Clinical Test Cases Table:

| TC ID | Input Biological Metrics | AI Expected Result | Actual Test Execution | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Age 25, Weight 65kg, BP 120/80 mmHg, Hemoglobin 140 g/L, Interval 90 days | **APPROVED**<br>Health Score: 100 | Passes screening, calls Web3 to sign and mine block | Success |
| **TC-02** | Age 17, Weight 50kg, BP 115/75 mmHg, Hemoglobin 130 g/L, Interval 120 days | **REJECTED**<br>Error: Under 18 years old | AI detects minimum age violation, blocks transaction | Success |
| **TC-03** | Age 20, Weight 42kg, BP 105/65 mmHg, Hemoglobin 120 g/L, Interval 180 days | **REJECTED**<br>Error: Underweight & Low Hemoglobin | AI assigns low score (< 60), triggers underweight and low hemoglobin alerts | Success |
| **TC-04** | Age 45, Weight 75kg, BP 185/105 mmHg, Hemoglobin 135 g/L, Interval 95 days | **REJECTED**<br>Error: Hypertensive Crisis | AI blocks immediately due to high risk of acute stroke during donation | Success |
| **TC-05** | Age 28, Weight 48kg, BP 85/55 mmHg, Hemoglobin 128 g/L, Interval 100 days | **REJECTED**<br>Error: Hypotension | AI blocks immediately to prevent risk of hypovolemic shock | Success |
| **TC-06** | Age 30, Weight 68kg, BP 120/80 mmHg, Hemoglobin 142 g/L, Interval 45 days | **REJECTED**<br>Error: Interval Too Short | AI detects last donation is under 84 days (12 weeks) | Success |
| **TC-07** | Age 42, Weight 50kg, BP 145/92 mmHg, Hemoglobin 132 g/L, Interval 90 days | **DEFERRED**<br>Health Score: 70 | Borderline high blood pressure, AI recommends resting for 15 minutes before remeasuring | Success |
| **TC-08** | Age 60, Weight 58kg, BP 130/85 mmHg, Hemoglobin 138 g/L, Interval 110 days | **APPROVED**<br>Health Score: 90 | Older age threshold, AI flags warning to prompt physician clinical monitoring | Success |

---

## 2. Security and Anti-Tampering Testing (Blockchain Ledger)

Test cases validating EVM Smart Contract integrity and its capacity to prevent malicious cyberattacks modifying clinical data:

### TC-09: Unauthorized Ownership Transfer Attack
- **Objective**: An attacker attempts to use the Private Key of Hospital B to invoke the `transferOwnership` function on a blood bag belonging to Hospital A.
- **Expected Behavior**: The EVM virtual machine executing the `onlyOwner` modifier detects that the caller address does not match the current owner's wallet. The transaction is reverted and logs the error on-chain.
- **Actual Result**: Transaction fails, the state of the blood bag remains intact on the Ganache Node.

### TC-10: Expired Blood Bag Distribution Attempt
- **Objective**: A medical technician attempts to distribute a stored blood bag that has exceeded the 42-day storage limit (current timestamp > block timestamp + 42 days).
- **Expected Behavior**: The `transferOwnership` function in the Smart Contract performs a temporal logic check and detects the expired blood bag. The transaction is blocked and reverted to prevent clinical accidents.
- **Actual Result**: Ganache reports an expired transaction error, and the Smart Contract rejects mining the block.
