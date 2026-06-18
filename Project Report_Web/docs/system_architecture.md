# BloodChain AI System Architecture Documentation

This document describes in detail the system architecture, processing layers, and operation mechanisms of the graduate project **"Blockchain for Managing and Securing Digital Blood Donation Records"**.

## 1. Overview of the Hybrid Architecture

The system is designed following a 3-tier hybrid architecture model (Three-Tier Architecture), combining the automated screening capability of the **Artificial Intelligence (AI Agent)** at the application edge with the data integrity and immutability of the **Blockchain Ledger** at the storage core.

```mermaid
graph TD
    A[Client Web GUI - Streamlit] -->|API Calls / JSON-RPC| B[AI Agent Backend Core - Python]
    B -->|SHA-256 Hashing| C[Private Health Vault]
    B -->|Sign & Broadcast Tx| D[Ganache Private Blockchain Node]
    D -->|Smart Contract| E[Solidity Smart Contract]
```

### Architectural Layers:

1. **Layer 1 — Presentation (Presentation Layer - Client UI)**:
   - Provides a real-time lookup portal for blood donors (public) and an operational dashboard for medical staff (portal).
   - Receives administrative info and biological metrics, and displays the logistics tracking history of each blood unit.

2. **Layer 2 — Business Logic (Business Logic Layer - AI Agent Core)**:
   - Executes short-circuit screening rules to assess the bio-safety of the donor before pushing data to the blockchain.
   - Encrypts personally identifiable information (National ID, Full Name) via cryptographic hashes to protect privacy.
   - Connects to middleware (Web3.py) to construct and sign transactions using client-side private keys.

3. **Layer 3 — Ledger Data (Ledger Data Layer - Blockchain)**:
   - The EVM virtual machine (Ganache PoA) executes the Solidity smart contract `BloodDonation.sol`.
   - Immutably locks the ownership state, volume, blood type, and shelf life (42 days) of the blood bag.

---

## 2. Data Privacy Protection Strategy

The system complies with strict medical data security standards (GDPR / HIPAA) utilizing a **Data Anonymization** solution:

- **One-way Cryptographic Hashing**: National ID, Full Name, and Date of Birth are hashed using the **SHA-256** algorithm combined with **cryptographic salting** to prevent dictionary and rainbow table attacks.
- **Hybrid Storage**:
  - **On-chain**: Stores only the representative hash (`donorHash`), blood bag ID (`bagId`), biological blood type (`bloodType`), volume, expiration timestamp, and owner wallet address. External observers viewing the public ledger see only anonymous hash strings.
  - **Off-chain (Private Health Vault)**: Actual personal identification records are securely stored in the hospital's internal, authorized database. The identity matching process is only available when a query is executed with a hash key matching the digital signature of the responsible doctor.

---

## 3. Cold Chain Logistics Process

Each blood bag, once successfully collected, progresses through states recorded immutably on the blockchain:

1. **Collected**: Initial registration from the blood donation station after passing the AI screening score.
2. **Stored**: Kept in central cold storage after passing negative epidemiological tests.
3. **Shared**: Ownership transferred to lower-level treatment hospitals via the `transferOwnership` function.
4. **Transfused**: Successfully transfused to a patient, closing the lifecycle of the blood bag.
5. **Expired**: Automatically locked from coordination and sent for disposal if the storage period exceeds 42 days.