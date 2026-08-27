# SecureID – Self-Sovereign Identity (SSI) & Digital Asset Management Platform

> **"Prove who you are — without handing over who you are."**

**Smart India Hackathon 2026**  
**Problem Statement ID:** SIH26125 – Blockchain-Based Secure Platform for Identity, Access Control, and Digital Asset Management  
**Organization:** Bharat Electronics Limited (BEL)  
**Theme:** Blockchain & Cybersecurity  
**Category:** Software  

---

## 📌 1. Project Overview

**SecureID** is an enterprise-grade, privacy-preserving Self-Sovereign Identity (SSI) and Digital Asset Management platform designed for citizens and organizations. It replaces centralized identity databases with a decentralized trust triad:

1. **Accredited Issuers** cryptographically sign Verifiable Credentials (VCs) and anchor SHA-256 state hashes onto the blockchain ledger.
2. **Citizens / Users** hold 100% ownership of their credentials in a hardware-protected digital wallet (device enclave off-chain).
3. **Verifiers** verify specific claims using **Selective Disclosure** (e.g., verifying degree status without accessing Date of Birth, Address, or Registration Numbers) against the immutable ledger with **Zero Raw PII stored on-chain**.

---

## 🏗️ 2. System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SECUREID ARCHITECTURE TRIAD                     │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   [ 1. Issuing Authority ]           [ 2. Citizen / User Wallet ]      │
│   (e.g., Sathyabama Institute)       (e.g., Deenprasath - did:...12345)│
│            │                                    │                      │
│            │ (1) Issue Signed VC                │                      │
│            ├───────────────────────────────────►│                      │
│            │                                    │                      │
│            │ (2) Anchor State Hash              │ (3) Generate Proof   │
│            │     (SHA-256 Digest)               │     (Disclose Degree)│
│            ▼                                    ▼                      │
│   ┌──────────────────┐               ┌────────────────────┐            │
│   │ Simulated Ledger │◄──────────────┤   [ 3. Verifier ]  │            │
│   │ (Block #1024)    │ (4) Check Hash│ (ABC Technologies) │            │
│   └──────────────────┘               └────────────────────┘            │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

### Privacy & Data Isolation Guarantees:
- **Off-Chain Personal Data:** Raw PII (Name, DOB, Home Address, Registration Number) is stored exclusively in the citizen's digital wallet enclave.
- **On-Chain State Proofs:** The ledger stores only SHA-256 hashes, issuer signatures, block timestamps, and revocation bits.
- **Zero-Knowledge / Selective Disclosure:** Verifiers receive only the attributes needed to fulfill authorization policies.

---

## ✨ 3. Core Features Implemented

1. **Enterprise Landing Page (`/`):**
   - High-tech cybersecurity theme with interactive SSI flow diagrams and 1-click role jump portals.
2. **Demo Role Selection Portal (`/login`):**
   - Fast 1-click switching between **Citizen / User**, **Issuing Authority**, and **Verifier / Organization**.
3. **Citizen Digital Wallet (`/user/wallet`):**
   - Glassmorphic verifiable credential cards (Degree, Professional Certifications, National ID).
   - "Full Credential" viewer with explicit hardware-enclave privacy isolation labeling.
4. **Selective Disclosure Studio (`/user/share`) [Flagship Demo]:**
   - Interactive claim selector: Toggle degree & institution vs confidential claims (DOB, Address).
   - Live side-by-side comparison: **LEFT: Full Credential** vs **RIGHT: Shared Proof**.
   - 5-stage animated cryptographic verification pipeline.
   - Generates Proof ID (`PRF-2026-0001`) with QR Code & direct test link.
5. **Digital Asset Management & Access Control (`/user/assets`):**
   - Manage property titles, academic records, licenses, and security clearance files.
   - Dynamic Multi-Party RBAC / ABAC matrix with live frontend/backend toggle switches.
6. **Issuing Authority Portal (`/issuer`):**
   - Form-based VC issuance with automatic ECDSA signature generation, SHA-256 state hashing, and block anchoring (`VC-EDU-2026-002`, `TX-9A83F2...`).
   - Cryptographic Revocation Registry with real-time on-chain status synchronization.
7. **Verifier Portal (`/verifier`):**
   - Verifies Proof IDs and QR codes against the simulated blockchain state.
   - Displays confirmed legitimacy with **100% Zero-PII leakage guarantee**.
8. **Blockchain Ledger Explorer (`/blockchain`):**
   - Visual block inspector (Block height, transactions, Merkle roots, validator nodes).
   - DID Registry viewer and direct SHA-256 state hash query tool.
9. **Interactive 14-Step SIH Demo Guide:**
   - Overlay modal guiding evaluators step-by-step through the end-to-end hackathon story!

---

## 🚀 4. How to Run Locally

### Prerequisites:
- Node.js (v18+ recommended)
- npm

### Step 1: Start Backend Server
```bash
cd backend
npm install
npm start
```
*Backend runs at `http://localhost:5000` with API health endpoint at `http://localhost:5000/api/health`.*

### Step 2: Start Frontend Application
```bash
cd frontend
npm install
npm run dev
```
*Frontend will open at `http://localhost:3000`.*

---

## 👥 5. Demo Accounts & Roles

| Role | Entity Name | DID Identifier | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Citizen / User** | Deenprasath | `did:secureid:user:12345` | Digital Wallet, Selective Disclosure, Asset RBAC |
| **Issuing Authority** | Sathyabama Institute | `did:secureid:issuer:sathyabama` | Credential Issuance, Ledger Anchoring, Revocation |
| **Verifier** | ABC Technologies | `did:secureid:verifier:abc` | Proof ID / QR Verification, Zero-PII Ingestion |
| **Verifier (Finance)** | ABC Bank | `did:secureid:verifier:abcbank` | Property Deed & Collateral Verification |

---

## 🎬 6. End-to-End 14-Step Hackathon Demo Story

1. **Step 1:** Log in as **Issuing Authority** (`Sathyabama Institute`).
2. **Step 2:** Open **Issue Credential** and issue a Degree Certificate for `Deenprasath`.
3. **Step 3:** Observe the SHA-256 hash anchored to the ledger (`TX-9A83F2...`, Block #1025).
4. **Step 4 & 5:** Switch to **Citizen / User** (`Deenprasath`) and open **Digital Wallet**.
5. **Step 6:** Switch to **Verifier** (`ABC Technologies`) and review the outbound verification request asking for degree validity.
6. **Step 7:** As `Deenprasath`, open **Selective Disclosure Studio**.
7. **Step 8:** Check **Degree** and **Institution**; leave **DOB**, **Address**, and **Registration Number** unchecked.
8. **Step 9:** Click **Generate Proof** → Watch the 5-step cryptographic pipeline generate `PRF-2026-0001`.
9. **Step 10 & 11:** As **Verifier**, input `PRF-2026-0001` (or click *Test Proof in Verifier Portal*).
10. **Step 12:** Verifier validates:
    - ✓ Issuer Signature Valid
    - ✓ Credential Hash Valid
    - ✓ Blockchain Record Verified
    - ✓ Credential Not Revoked
11. **Step 13:** Verifier sees **ONLY** Degree and Institution. **DOB, Address, and Registration Number are completely hidden.**
12. **Step 14:** Review the **Audit Log** and **Blockchain Explorer** to confirm immutable transaction record.

---

## 🔗 7. Simulated Blockchain vs Production Hyperledger Fabric

| Feature | Current Prototype (MVP) | Production Hyperledger Fabric |
| :--- | :--- | :--- |
| **Ledger Engine** | Modular `blockchainService.js` in Node.js | Hyperledger Fabric Permissioned Ledger |
| **Consensus Mechanism** | Simulated RAFT with Block Chaining | Production RAFT Consensus on Orderer Nodes |
| **Smart Contracts** | Express Controller Ledger State Store | Go / Node.js Chaincode (Smart Contracts) |
| **Identity / DID** | SHA-256 DID Mapping & ECDSA Sim | Fabric CA (Certificate Authority) & MSP |
| **Privacy / ZKP** | Selective attribute masking | Hyperledger Idemix (Zero-Knowledge Proofs) |

> **Architecture Note:** The backend service `blockchainService.js` is built with modular interfaces so it can be swapped with `@hyperledger/fabric-gateway` and chaincode without changing the frontend or REST API contracts.

---

## 🛡️ 8. Future Cryptographic Roadmap

- **Hyperledger Idemix Integration:** Native pairing-based cryptographic zero-knowledge proofs for blind attribute issuance and revocation accumulators.
- **W3C Decentralized Identifiers (DIDs):** Integration with `did:indy` and `did:ion`.
- **Encrypted IPFS Storage:** Decentralized off-chain encrypted asset document storage.
- **Mobile Hardware Enclave:** Integration with Apple Secure Enclave & Android StrongBox via WebAuthn/FIDO2.

---

## 📄 9. Project Metadata

- **SIH Problem Code:** SIH26125
- **Team Focus:** Self-Sovereign Identity, Zero-Knowledge Selective Disclosure, Blockchain Ledger
- **Status:** Complete Functional MVP Prototype
