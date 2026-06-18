# BloodChain AI — Secure Blood Donation Management & AI Screening System

A research project integrating **Artificial Intelligence (AI Agent)** and **Decentralized Ledger Technology (Blockchain)** in blood donation management. The system automates the biological metrics screening of donors using an AI agent, encrypts sensitive identification using one-way cryptographic hashing, and records transactions immutably on a local blockchain network (Ganache PoA).

---

## 📂 Repository Directory Layout

```text
bloodchain-ai/
├── .gitignore               # Git untracked exclusions file
├── LICENSE                  # MIT open-source license
├── README.md                # System documentation and instructions (This file)
├── index.html               # Web Portal application for medical staff and public lookup
├── assets/
│   └── favicon.svg          # Application icon (Drop icon)
├── css/
│   ├── variables.css        # Color variables and Design System tokens
│   ├── base.css             # Basic styles, typography, and button configurations
│   ├── layout.css           # UI layout structure and navigation menus (Sidebar)
│   ├── portal.css           # Dashboard interface, input forms, and keyframes animations
│   └── responsive.css       # Mobile and tablet responsiveness configurations
├── js/
│   ├── app.js               # Entry point - System modules initialization
│   ├── particles.js         # Canvas particles background animation
│   ├── ai-agent.js          # AI Agent clinical screening ruleset module (Rule-based)
│   ├── blockchain-sim.js    # Local Ethereum PoA simulation and transaction hash creation (SHA-256)
│   ├── inventory.js         # Blood bag distribution status and local database simulation
│   ├── search.js            # Ctrl+K quick command search feature
│   └── portal.js            # Tab switching controller and user interactions
├── contracts/
│   └── BloodDonation.sol    # Solidity smart contract managing blood bag supply chain
└── docs/
    ├── system_architecture.md # System architecture documentation (3-tier layout)
    ├── test_cases.md        # System test scenarios documentation (10 test cases)
    └── UML_Diagrams/        # SVG vector UML diagrams repository
        ├── usecase_diagram.svg       # Use Case Diagram
        ├── sequence_screening.svg    # AI Screening Sequence Diagram
        ├── sequence_logistics.svg    # Storing/Distribution Sequence Diagram
        ├── dataflow_diagram.svg      # Data Flow Diagram Level 1
        ├── entity_relationship.svg   # Entity Relationship Diagram
        └── activity_routing.svg      # AI Agent Screening Activity Diagram
```

---

## ⚡ Core Features

1. **Operational Dashboard**: Monitor total stored volume, available blood units, and real-time statistics of blood types in inventory.
2. **AI Screening Station**: Form inputting 8 physiological variables of the donor. Automatically calculates safety score (0-100) and results (Eligible, Deferred, Rejected) in under 200ms.
3. **SHA-256 Privacy Hashing**: Personal identifiable information (PII) is encrypted via one-way cryptographic hashes on client-side before sending to the Blockchain ledger.
4. **Local Blockchain Explorer**: Displays the list of cryptographically linked blocks, including transaction hash, performing wallet addresses, height, and attached metadata hashes.
5. **Cold Chain Logistics & Distribution**: Allows medical technicians to update distribution states (Collected -> Stored -> Shared -> Transfused) to trace blood bag lifecycle.
6. **Public Verification & Lookup**: Allows donors or hospitals to input transaction hashes/bag IDs to decrypt matching administrative records and verify supply timelines.

---

## 🛠️ Technology Stack

* **User Interface**: HTML5, Vanilla CSS3 (Custom variables, responsive media-queries), Vanilla JavaScript (ES6 modules).
* **Animations & Effects**: Canvas 2D API for dynamic interactive network particles backgrounds, smooth and CPU-optimized.
* **Ledger Simulation**: Client-side cryptography APIs (SHA-256, random hash generator) simulating local Ethereum blockchain operations.
* **Smart Contract**: Solidity (version ^0.8.20) for Ethereum virtual machine.
* **UML Diagrams**: Vector graphics in SVG format, sharp and scaling on high-resolution displays.

---

## 🚀 Getting Started

1. Download this web project folder to your local machine.
2. Double-click the `index.html` file to open it directly in any modern web browser (Chrome, Edge, Firefox, Safari) to experience the demo.
   - *The DApp runs entirely client-side (static frontend). No Node.js environment or complex local web servers are required to run the demo.*
3. Testing the clinical dashboard (Medical Staff):
   - Click the **"Portal Login"** or **"Hospital Portal"** buttons on the homepage.
   - Click the **AI Screening Station** menu, or click the **Quick Test Cases** buttons to auto-fill mock metrics, watch the AI score health, and register blocks on-chain instantaneously.
4. Resize the browser window or use mobile developer tools to inspect the responsive design and smooth layout flows.

---

## 📄 License & Usage

The project is distributed under the **MIT License**. See the `LICENSE` file for more details.
Academic research project for Graduate Blockchain Course assignment.
