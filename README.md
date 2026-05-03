# Inventory-First Lead Management CRM (MVP)

A smart, logic-driven CRM MVP designed specifically for PG (Paying Guest) Booking Operations. This system replaces generic CRUD forms with intelligent parsing, auto-matching, and guided automation to convert leads into bookings seamlessly.

---

## 🚀 Live Demo
https://samarthtech77.github.io/gharpayy-crm/

---

## 🗺️ User Flow
This system is built around a guided, frictionless pipeline journey:
1. **Lead Ingestion**: Operator pastes rough notes from WhatsApp or a call into the *Quick Add* form.
2. **Auto-Parsing**: The engine instantly extracts the preferred Area and Budget.
3. **Inventory Matching**: The parsed data is run through the scoring engine against all available PG properties.
4. **Recommendation**: The system instantly displays the *Best Property to Pitch*.
5. **Tour Scheduled**: With a single click, a Tour is scheduled and handed off to the Sales Closer (TCM).
6. **TCM Closing**: The TCM is equipped with a *Pitching Guide* and a *Closing Checklist* to handle objections and show the room.
7. **Resolution**: The tour is marked as Booked or Lost, automatically updating the pipeline and HR metrics.

---

## 🧠 System Intelligence
This isn't just a database interface; it's an operational engine that makes decisions:

- **Dynamic Scoring Logic**: Every lead is scored against inventory using the formula: `matchScore = areaMatch + budgetFit + roomTypeFit`. Exact matches receive high points, nearby/slight over-budget matches receive medium points.
- **Auto Property Recommendation**: The property with the highest `matchScore` is surfaced instantly, eliminating the need for ops agents to manually search availability sheets.
- **Pipeline Automation**: State transitions are heavily automated. A lead moves from `New` → `Parsed` → `Matched` → `Tour Scheduled` → `Booked` automatically as actions are taken, reducing manual data entry errors.
- **Duplicate Shield**: Incoming phone numbers are checked against existing leads. If matched, the system blocks re-entry and prompts the user to route the new inquiry to the existing lead's active pipeline.

---

## 🧩 Area-Based Ownership

Each user operates within a specific area (e.g., HSR, Koramangala), ensuring:
- localized lead handling
- targeted inventory matching
- realistic operational simulation

---

## 🌟 WOW Factors
- **Zero Data Re-entry**: Information pasted once flows seamlessly through the entire pipeline.
- **One-Click Tour Scheduling**: Bypasses tedious calendar forms by automatically scheduling the tour with the top recommended property.
- **Real-Time Inventory Pressure**: The HR/Admin War Room dynamically calculates supply vs. demand per area to flag bottlenecks.
- **Contextual Coach**: A floating assistant that reads the system state and suggests next actions (e.g., "High demand in HSR, acquire more properties!").

---

## 🥇 Why This Solution Stands Out
- **Reduces Manual Work**: Eliminates the "swivel-chair" process of copying lead info from a CRM and pasting it into an inventory spreadsheet.
- **Improves Conversion Efficiency**: Hands TCMs (Closers) exactly *why* a property fits a lead, arming them with the right pitch.
- **Removes Duplicate Data Entry**: Enforces a strict duplicate-handling logic at the point of entry.
- **Provides Guided Decision-Making**: The *Next Action System* ensures users always know what to do next based on the lead's exact pipeline stage.

---

## 📸 Screenshots

### 1. Quick Add Lead & Live Matching
![Quick Add Lead](assets/quick_add_lead.png)

### 2. Flow Ops Dashboard & Next Actions
![Flow Ops Dashboard](assets/flow_ops_dashboard.png)

### 3. TCM Dashboard & Closing Checklist
![TCM Dashboard](assets/tcm_dashboard.png)

### 4. HR War Room & Pipeline Health
![HR Admin Pipeline](assets/hr_admin_pipeline.png)

---

## 🚀 How to Run
This MVP is built using React via CDN for immediate, zero-build execution.
1. Open the project folder.
2. Double-click `index.html` to open it in any modern web browser.
3. No Node.js or `npm install` is required! All state is managed locally via React Context for the purpose of this demonstration.
