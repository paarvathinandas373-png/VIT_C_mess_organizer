# MessMate — Hostel Mess Live Seat Tracker

**MessMate** is a zero-dependency, browser-based web application for hostel students to view the live dining hall seating arrangement, occupy vacant seats, track their active seat, and mark seats vacant upon leaving so other students immediately see them as available.

---

## Features

- **Interactive Dining Hall Floor Plan (66 Seats, 12 Tables, 3 Zones)**
  - **Zone A — Main Dining Hall**: Tables `T1`–`T6` (6-seaters)
  - **Zone B — Quick-Bite Corner**: Tables `T7`–`T9` (4-seaters)
  - **Zone C — Group & Window Side**: Tables `T10`–`T12` (6-seaters)
  - Visual orientation landmarks: Mess Entrance, Food & Buffet Counter, Handwash & Water, and Plate Drop & Exit.
- **Clear Seat Status Indicators**
  - **Green**: Vacant (click to occupy)
  - **Blue**: Your currently occupied seat
  - **Red**: Occupied by another student
  - **Pulsing Green (`FREE!`)**: Recently vacated seat (highlighted for 15 seconds)
- **Occupy, Switch & Leave Flows**
  - Click any green seat (or use **Quick-Assign Nearest Vacant Seat**) to check in with your Name, Roll/ID Number, optional Hostel Room, and estimated meal duration (`15`, `25`, or `40` minutes).
  - Sticky **Active Seat Banner** shows your current table/seat, live elapsed dining timer, **Locate on Map**, **Switch Seat**, and **Leave Seat (Mark Vacant)**.
  - Clicking **Leave Seat (Mark Vacant)** frees the seat immediately, updates the **Live Vacancy & Activity Feed** with a 1-click **Occupy** shortcut, and notifies anyone watching that seat.
- **Filters, Search & Group Seating**
  - Filter by zone (`All Zones`, `Zone A`, `Zone B`, `Zone C`) or availability (`Has Vacant Seats`, `Just Vacated!`, `2+ Seats Together`, `4+ Seats Together`).
  - Search by seat code (e.g., `T2-S1`) or a friend's name.
- **First-Time Beginner Guidance**
  - Auto-launching 4-step interactive **Beginner Guide** modal (re-openable anytime from the header).
  - Dismissible 3-step **First-Time Guide** checklist tracking profile setup, occupying a seat, and leaving a seat.
  - Collapsible **Beginner FAQ & Mess Etiquette** section.
- **Real-Time Multi-Tab Sync & Demo Tools**
  - Syncs seat changes across open browser tabs using `BroadcastChannel` (`messmate_live_sync`) and `localStorage` `storage` events.
  - **Quick Multi-Student Perspective Switcher** in the profile modal to test how seats appear to different students.
  - **Live Sim** toggle to simulate students arriving and vacating seats automatically, plus **Reset Demo** to restore initial seeded occupancy.
  - **Automatic Stale-Seat Cleanup**: Releases seats that remain occupied 45 minutes past their expected dining duration.
- **Meal Menus & Peak-Hour Waitlist**
  - Dynamic menu display for Breakfast, Lunch, Snacks, and Dinner sessions.
  - Peak-hour waitlist form to queue solo or group seat requests.

---

## Project Structure

```text
.
├── index.html   # Semantic layout, floor plan container, banners, sidebar, and <dialog> modals
├── styles.css   # Responsive styling, color-coded seat states, table/chair geometry, and modal rules
├── app.js       # Seat state management, floor plan rendering, cross-tab sync, tour, and simulator
└── README.md    # Project documentation
```

---

## Getting Started

No build tools, Node.js, or backend servers are required.

### Option 1: Open Directly
Double-click `index.html` (or open it in any modern browser).

### Option 2: Run with Python Local Server
From the project directory, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Open a second tab to `http://localhost:8000` to see live cross-tab seat updates in real time.

---

## Usage Guide for First-Time Students

1. **Set Your Student ID**: Click **Set Student ID** in the top-right header (or fill it in when clicking your first seat).
2. **Pick a Green Seat**: Tap any green vacant chair on the floor plan—or click **Quick-Assign Nearest Vacant Seat**.
3. **Leave When Done**: When you finish eating, click **Leave Seat (Mark Vacant)** in the sticky blue banner (or click your blue seat) so other students immediately see it as free.
