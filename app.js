(() => {
  "use strict";

  const STORAGE_KEYS = {
    MESS_STATE: "messmate_state_v1",
    SAVED_STUDENT: "messmate_saved_student_v1",
    TAB_STUDENT: "messmate_tab_student_v1",
    OPEN_TABS: "messmate_open_tabs_v1",
    TOUR_SEEN: "messmate_tour_seen_v1",
    CHECKLIST: "messmate_checklist_v1",
    WATCHED_SEATS: "messmate_watched_seats_v1"
  };

  const JUST_VACATED_MS = 15000;
  const STALE_GRACE_MS = 45 * 60 * 1000;

  const ZONES = [
    {
      id: "A",
      name: "Zone A: Main Dining Hall",
      subtitle: "Near Food & Buffet Counter",
      tables: [
        { id: "T1", label: "Table T1", seatsCount: 6 },
        { id: "T2", label: "Table T2", seatsCount: 6 },
        { id: "T3", label: "Table T3", seatsCount: 6 },
        { id: "T4", label: "Table T4", seatsCount: 6 },
        { id: "T5", label: "Table T5", seatsCount: 6 },
        { id: "T6", label: "Table T6", seatsCount: 6 }
      ]
    },
    {
      id: "B",
      name: "Zone B: Quick-Bite Corner",
      subtitle: "Fast 4-Seater Tables near Water Station",
      tables: [
        { id: "T7", label: "Table T7", seatsCount: 4 },
        { id: "T8", label: "Table T8", seatsCount: 4 },
        { id: "T9", label: "Table T9", seatsCount: 4 }
      ]
    },
    {
      id: "C",
      name: "Zone C: Group & Window Side",
      subtitle: "Breezy Window Seating near Exit",
      tables: [
        { id: "T10", label: "Table T10", seatsCount: 6 },
        { id: "T11", label: "Table T11", seatsCount: 6 },
        { id: "T12", label: "Table T12", seatsCount: 6 }
      ]
    }
  ];

  const SAMPLE_STUDENTS = [
    { studentId: "stu_rohan", name: "Rohan Verma", roll: "23CS041", room: "A-104" },
    { studentId: "stu_ananya", name: "Ananya Iyer", roll: "23EC019", room: "G-212" },
    { studentId: "stu_kabir", name: "Kabir Singh", roll: "22ME088", room: "B-305" },
    { studentId: "stu_meera", name: "Meera Nair", roll: "24CS012", room: "G-108" },
    { studentId: "stu_vikram", name: "Vikram Patel", roll: "22EE054", room: "C-201" },
    { studentId: "stu_sneha", name: "Sneha Reddy", roll: "23BT033", room: "G-314" },
    { studentId: "stu_arjun", name: "Arjun Menon", roll: "23CS112", room: "A-209" },
    { studentId: "stu_pooja", name: "Pooja Kulkarni", roll: "24EC047", room: "G-119" },
    { studentId: "stu_siddharth", name: "Siddharth Rao", roll: "22CE021", room: "B-114" },
    { studentId: "stu_tanya", name: "Tanya Gupta", roll: "23CS077", room: "G-220" },
    { studentId: "stu_dev", name: "Dev Joshi", roll: "24ME015", room: "C-103" },
    { studentId: "stu_ishaan", name: "Ishaan Khan", roll: "22CS063", room: "A-311" },
    { studentId: "stu_kavya", name: "Kavya Das", roll: "23EE091", room: "G-302" },
    { studentId: "stu_nikhil", name: "Nikhil Bansal", roll: "23ME050", room: "B-218" },
    { studentId: "stu_riya", name: "Riya Sharma", roll: "24CS084", room: "G-105" },
    { studentId: "stu_pranav", name: "Pranav Kumar", roll: "22BT029", room: "C-307" },
    { studentId: "stu_aditi", name: "Aditi Joshi", roll: "23EC066", room: "G-204" },
    { studentId: "stu_varun", name: "Varun Malhotra", roll: "22CS014", room: "A-118" }
  ];

  const PERSONA_PRESETS = [
    { studentId: "stu_aarav", name: "Aarav Sharma", roll: "23CS104", room: "B-204" },
    { studentId: "stu_diya", name: "Diya Nair", roll: "23EC118", room: "G-215" },
    { studentId: "stu_karthik", name: "Karthik R.", roll: "22ME045", room: "C-110" }
  ];

  const MEAL_MENUS = {
    breakfast: {
      title: "Breakfast Menu (7:30–9:30 AM)",
      items: ["Masala Dosa & Sambar", "Idli Vada + Coconut Chutney", "Boiled Eggs / Sprouts", "Bread Butter & Jam", "Filter Coffee & Tea"]
    },
    lunch: {
      title: "Lunch Menu (12:30–2:30 PM)",
      items: ["Jeera Rice & Steamed Rice", "Dal Tadka & Rajma Masala", "Paneer Butter Masala / Egg Curry", "Phulka Roti & Curd", "Fresh Salad & Gulab Jamun"]
    },
    snacks: {
      title: "Evening Snacks (4:30–6:00 PM)",
      items: ["Hot Samosa & Mint Chutney", "Veg Maggi / Poha", "Banana & Seasonal Fruit", "Masala Chai & Cold Coffee"]
    },
    dinner: {
      title: "Dinner Menu (7:30–9:30 PM)",
      items: ["Veg Pulao & Chapati", "Chana Masala & Mix Veg", "Dal Fry & Rasam", "Buttermilk & Pickle", "Rice Kheer"]
    }
  };

  const TOUR_STEPS = [
    {
      icon: "🎓",
      title: "Welcome to MessMate!",
      body: "First time in the hostel mess? MessMate shows every seat in the dining hall in real time so you never have to wander around holding a full plate. Start by setting your Student Name and Roll Number (or enter it when you pick a seat)."
    },
    {
      icon: "🗺️",
      title: "Read the Seating Arrangement & Colors",
      body: "Tables are organized into 3 zones with entrance, buffet, water, and exit landmarks. Green seats are VACANT, Red seats are OCCUPIED by other students, and Blue is YOUR seat. Newly freed seats pulse bright green so you spot them fast."
    },
    {
      icon: "🪑",
      title: "Occupy a Vacant Seat (Solo or Friends)",
      body: "Tap any green chair on the map—or hit 'Quick-Assign Nearest Vacant Seat'—to reserve your spot. Eating with friends? Use the '2+ Seats Together' or '4+ Seats Together' filter above the floor plan."
    },
    {
      icon: "✅",
      title: "Leave Your Seat So It Shows Vacant",
      body: "When you finish your meal, tap the green 'Leave Seat (Mark Vacant)' button in the top blue banner (or click your blue chair). Your seat immediately turns green with a 'FREE!' pulse and broadcasts to all other students!"
    }
  ];

  // Runtime references
  const tabId = `tab_${Math.random().toString(36).slice(2, 10)}`;
  const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("messmate_live_sync") : null;

  let messState = null;
  let currentStudent = null;
  let checklistState = { profile: false, occupy: false, leave: false, dismissed: false };
  let watchedSeats = [];

  let activeZone = "all";
  let activeAvailability = "all";
  let searchQuery = "";
  let isSwitchingSeat = false;
  let simIntervalId = null;
  let tourIndex = 0;
  let activeModalSeatId = null;

  // DOM Elements
  const dom = {
    mealSessionSelect: document.getElementById("mealSessionSelect"),
    mealSessionBadge: document.getElementById("mealSessionBadge"),
    openTourBtn: document.getElementById("openTourBtn"),
    simulateToggleBtn: document.getElementById("simulateToggleBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),
    profileBtn: document.getElementById("profileBtn"),
    profileBtnText: document.getElementById("profileBtnText"),

    beginnerChecklist: document.getElementById("beginnerChecklist"),
    dismissChecklistBtn: document.getElementById("dismissChecklistBtn"),
    checkStepProfile: document.getElementById("checkStepProfile"),
    checkStepOccupy: document.getElementById("checkStepOccupy"),
    checkStepLeave: document.getElementById("checkStepLeave"),

    mySeatBanner: document.getElementById("mySeatBanner"),
    notSeatedView: document.getElementById("notSeatedView"),
    quickAssignBtn: document.getElementById("quickAssignBtn"),
    activeSeatedView: document.getElementById("activeSeatedView"),
    mySeatTitle: document.getElementById("mySeatTitle"),
    mySeatStudentTag: document.getElementById("mySeatStudentTag"),
    mySeatTimer: document.getElementById("mySeatTimer"),
    switchModeNotice: document.getElementById("switchModeNotice"),
    locateMySeatBtn: document.getElementById("locateMySeatBtn"),
    switchSeatBtn: document.getElementById("switchSeatBtn"),
    leaveMySeatBtn: document.getElementById("leaveMySeatBtn"),

    statVacantCount: document.getElementById("statVacantCount"),
    statVacantSub: document.getElementById("statVacantSub"),
    statOccupiedCount: document.getElementById("statOccupiedCount"),
    statTotalSub: document.getElementById("statTotalSub"),
    statCrowdLabel: document.getElementById("statCrowdLabel"),
    statWaitEst: document.getElementById("statWaitEst"),
    statCrowdBar: document.getElementById("statCrowdBar"),
    statGroupTables: document.getElementById("statGroupTables"),

    zoneTabs: document.getElementById("zoneTabs"),
    availabilityFilter: document.getElementById("availabilityFilter"),
    seatSearchInput: document.getElementById("seatSearchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    seatingMap: document.getElementById("seatingMap"),
    emptyFilterState: document.getElementById("emptyFilterState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    activityFeed: document.getElementById("activityFeed"),
    menuTitle: document.getElementById("menuTitle"),
    menuItemsList: document.getElementById("menuItemsList"),
    waitlistForm: document.getElementById("waitlistForm"),
    waitlistName: document.getElementById("waitlistName"),
    waitlistSize: document.getElementById("waitlistSize"),
    waitlistList: document.getElementById("waitlistList"),
    waitlistCountBadge: document.getElementById("waitlistCountBadge"),

    beginnerFaq: document.getElementById("beginnerFaq"),

    tourModal: document.getElementById("tourModal"),
    tourStepBadge: document.getElementById("tourStepBadge"),
    tourIllustration: document.getElementById("tourIllustration"),
    tourTitle: document.getElementById("tourTitle"),
    tourBody: document.getElementById("tourBody"),
    tourDots: document.getElementById("tourDots"),
    tourPrevBtn: document.getElementById("tourPrevBtn"),
    tourNextBtn: document.getElementById("tourNextBtn"),
    tourSkipBtn: document.getElementById("tourSkipBtn"),

    seatActionModal: document.getElementById("seatActionModal"),
    seatModalTitle: document.getElementById("seatModalTitle"),
    seatModalCloseBtn: document.getElementById("seatModalCloseBtn"),
    seatModalBody: document.getElementById("seatModalBody"),

    profileModal: document.getElementById("profileModal"),
    profileModalCloseBtn: document.getElementById("profileModalCloseBtn"),
    profileForm: document.getElementById("profileForm"),
    studentNameInput: document.getElementById("studentNameInput"),
    studentRollInput: document.getElementById("studentRollInput"),
    studentRoomInput: document.getElementById("studentRoomInput"),
    personaList: document.getElementById("personaList"),

    toastContainer: document.getElementById("toastContainer")
  };

  // Helpers
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeGetJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSetJson(storage, key, val) {
    try {
      storage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
  }

  function formatClockTime(ts) {
    return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function showToast(message, variant = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${variant === "success" ? "toast-success" : variant === "warning" ? "toast-warning" : ""}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  // Floor Plan Catalog Helpers
  function buildAllSeatCatalog() {
    const catalog = [];
    for (const zone of ZONES) {
      for (const table of zone.tables) {
        for (let i = 1; i <= table.seatsCount; i += 1) {
          const seatCode = `S${i}`;
          const seatId = `${table.id}-${seatCode}`;
          catalog.push({
            seatId,
            seatCode,
            seatNum: i,
            tableId: table.id,
            tableLabel: table.label,
            seatsCount: table.seatsCount,
            zoneId: zone.id,
            zoneName: zone.name
          });
        }
      }
    }
    return catalog;
  }

  const SEAT_CATALOG = buildAllSeatCatalog();
  const SEAT_META_BY_ID = Object.fromEntries(SEAT_CATALOG.map((s) => [s.seatId, s]));

  function createSeededMessState() {
    const now = Date.now();
    const seats = {};
    for (const item of SEAT_CATALOG) {
      seats[item.seatId] = {
        occupant: null,
        justVacatedAt: null
      };
    }

    const seededIds = [
      "T1-S1", "T1-S2", "T1-S4",
      "T2-S1", "T2-S5",
      "T3-S2", "T3-S3", "T3-S6",
      "T4-S1", "T4-S4",
      "T5-S3",
      "T7-S1", "T7-S4",
      "T8-S2",
      "T10-S1", "T10-S5",
      "T11-S2", "T12-S4"
    ];

    seededIds.forEach((seatId, idx) => {
      const stu = SAMPLE_STUDENTS[idx % SAMPLE_STUDENTS.length];
      const minsAgo = 3 + ((idx * 5) % 19);
      seats[seatId].occupant = {
        studentId: stu.studentId,
        name: stu.name,
        roll: stu.roll,
        room: stu.room,
        occupiedAt: now - minsAgo * 60 * 1000,
        durationMins: 25
      };
    });

    return {
      mealSession: "lunch",
      seats,
      activity: [
        {
          id: "act_seed_1",
          type: "vacant",
          seatId: "T2-S3",
          message: "Seat T2-S3 (Zone A) is now VACANT — freed by Priya M.",
          timestamp: now - 45 * 1000
        },
        {
          id: "act_seed_2",
          type: "occupy",
          seatId: "T3-S2",
          message: "Sneha Reddy (23BT033) occupied T3-S2.",
          timestamp: now - 3 * 60 * 1000
        }
      ],
      waitlist: [
        { id: "wl_1", name: "Raghav & Friends", size: 3, joinedAt: now - 4 * 60 * 1000 }
      ],
      updatedAt: now
    };
  }

  function loadMessState() {
    const stored = safeGetJson(localStorage, STORAGE_KEYS.MESS_STATE, null);
    if (!stored || !stored.seats || Object.keys(stored.seats).length !== SEAT_CATALOG.length) {
      const fresh = createSeededMessState();
      safeSetJson(localStorage, STORAGE_KEYS.MESS_STATE, fresh);
      return fresh;
    }
    return stored;
  }

  function saveMessState(broadcast = true) {
    messState.updatedAt = Date.now();
    safeSetJson(localStorage, STORAGE_KEYS.MESS_STATE, messState);
    if (broadcast && channel) {
      channel.postMessage({ type: "STATE_UPDATED", senderTab: tabId, updatedAt: messState.updatedAt });
    }
  }

  // Multi-tab Identity & Heartbeat
  function getActiveOtherTabs() {
    const now = Date.now();
    const tabs = safeGetJson(localStorage, STORAGE_KEYS.OPEN_TABS, {});
    const active = {};
    for (const [id, info] of Object.entries(tabs)) {
      if (now - info.lastSeen < 10000) {
        active[id] = info;
      }
    }
    return active;
  }

  function updateTabHeartbeat() {
    const tabs = getActiveOtherTabs();
    tabs[tabId] = {
      studentId: currentStudent ? currentStudent.studentId : null,
      lastSeen: Date.now()
    };
    safeSetJson(localStorage, STORAGE_KEYS.OPEN_TABS, tabs);
  }

  function initStudentIdentity() {
    const tabStudent = safeGetJson(sessionStorage, STORAGE_KEYS.TAB_STUDENT, null);
    if (tabStudent && tabStudent.studentId) {
      currentStudent = tabStudent;
      updateTabHeartbeat();
      return;
    }

    const savedStudent = safeGetJson(localStorage, STORAGE_KEYS.SAVED_STUDENT, null);
    const activeTabs = getActiveOtherTabs();
    const otherTabClaimingSaved = savedStudent
      ? Object.entries(activeTabs).some(([id, info]) => id !== tabId && info.studentId === savedStudent.studentId)
      : false;

    if (savedStudent && !otherTabClaimingSaved) {
      currentStudent = savedStudent;
      safeSetJson(sessionStorage, STORAGE_KEYS.TAB_STUDENT, currentStudent);
    } else if (savedStudent && otherTabClaimingSaved) {
      // Second tab opened while primary student is already active in Tab 1
      currentStudent = { ...PERSONA_PRESETS[1] };
      safeSetJson(sessionStorage, STORAGE_KEYS.TAB_STUDENT, currentStudent);
      setTimeout(() => {
        showToast(
          `Tab 2 opened as ${currentStudent.name} (${currentStudent.roll}) so you can test live seat updates across tabs!`,
          "info"
        );
      }, 600);
    } else {
      currentStudent = {
        studentId: `stu_${Math.random().toString(36).slice(2, 8)}`,
        name: "",
        roll: "",
        room: ""
      };
      safeSetJson(sessionStorage, STORAGE_KEYS.TAB_STUDENT, currentStudent);
    }
    updateTabHeartbeat();
  }

  function setCurrentStudent(profile, persistGlobal = true) {
    currentStudent = {
      studentId: profile.studentId || `stu_${Math.random().toString(36).slice(2, 8)}`,
      name: profile.name.trim(),
      roll: profile.roll.trim().toUpperCase(),
      room: (profile.room || "").trim().toUpperCase()
    };
    safeSetJson(sessionStorage, STORAGE_KEYS.TAB_STUDENT, currentStudent);
    if (persistGlobal) {
      safeSetJson(localStorage, STORAGE_KEYS.SAVED_STUDENT, currentStudent);
    }
    if (currentStudent.name && currentStudent.roll) {
      checklistState.profile = true;
      saveChecklist();
    }
    updateTabHeartbeat();
    renderAll();
  }

  function hasCompleteProfile() {
    return Boolean(currentStudent && currentStudent.name.trim() && currentStudent.roll.trim());
  }

  function findMyOccupiedSeatId() {
    if (!currentStudent || !currentStudent.studentId) return null;
    for (const [seatId, entry] of Object.entries(messState.seats)) {
      if (entry.occupant && entry.occupant.studentId === currentStudent.studentId) {
        return seatId;
      }
    }
    return null;
  }

  function loadChecklist() {
    checklistState = safeGetJson(localStorage, STORAGE_KEYS.CHECKLIST, {
      profile: false,
      occupy: false,
      leave: false,
      dismissed: false
    });
    if (hasCompleteProfile()) {
      checklistState.profile = true;
    }
  }

  function saveChecklist() {
    safeSetJson(localStorage, STORAGE_KEYS.CHECKLIST, checklistState);
  }

  function loadWatchedSeats() {
    watchedSeats = safeGetJson(sessionStorage, STORAGE_KEYS.WATCHED_SEATS, []);
  }

  function saveWatchedSeats() {
    safeSetJson(sessionStorage, STORAGE_KEYS.WATCHED_SEATS, watchedSeats);
  }

  // Core Actions
  function pushActivity(type, seatId, message) {
    messState.activity.unshift({
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      seatId,
      message,
      timestamp: Date.now()
    });
    if (messState.activity.length > 20) {
      messState.activity.length = 20;
    }
  }

  function checkWatchedSeatAndNotify(seatId, freedByName) {
    if (watchedSeats.includes(seatId)) {
      watchedSeats = watchedSeats.filter((id) => id !== seatId);
      saveWatchedSeats();
      showToast(`Alert: Watched seat ${seatId} just became VACANT (freed by ${freedByName})!`, "success");
    }
  }

  function vacateSeatInternal(seatId, reasonLabel = "left") {
    const entry = messState.seats[seatId];
    if (!entry || !entry.occupant) return null;
    const prevOccupant = entry.occupant;
    const meta = SEAT_META_BY_ID[seatId];
    entry.occupant = null;
    entry.justVacatedAt = Date.now();

    const verb = reasonLabel === "auto" ? "auto-released" : `freed by ${prevOccupant.name}`;
    pushActivity("vacant", seatId, `Seat ${seatId} (Zone ${meta.zoneId}) is now VACANT — ${verb}.`);
    checkWatchedSeatAndNotify(seatId, prevOccupant.name);
    return prevOccupant;
  }

  function occupySeat(seatId, studentProfile, durationMins = 25) {
    const targetEntry = messState.seats[seatId];
    if (!targetEntry) return;

    if (targetEntry.occupant && targetEntry.occupant.studentId !== studentProfile.studentId) {
      showToast(`Seat ${seatId} was just occupied by ${targetEntry.occupant.name}. Please pick another green seat.`, "warning");
      renderAll();
      return;
    }

    setCurrentStudent(studentProfile, true);
    const previousSeatId = findMyOccupiedSeatId();

    if (previousSeatId && previousSeatId !== seatId) {
      vacateSeatInternal(previousSeatId, "switched");
    }

    targetEntry.occupant = {
      studentId: currentStudent.studentId,
      name: currentStudent.name,
      roll: currentStudent.roll,
      room: currentStudent.room,
      occupiedAt: Date.now(),
      durationMins: Number(durationMins) || 25
    };
    targetEntry.justVacatedAt = null;

    if (previousSeatId && previousSeatId !== seatId) {
      pushActivity("occupy", seatId, `${currentStudent.name} switched from ${previousSeatId} to ${seatId}.`);
      showToast(`Moved to ${seatId}! Previous seat ${previousSeatId} is now marked VACANT.`, "success");
    } else {
      pushActivity("occupy", seatId, `${currentStudent.name} (${currentStudent.roll}) occupied ${seatId}.`);
      showToast(`You occupied ${seatId}. Click "Leave Seat" when you're done!`, "success");
    }

    isSwitchingSeat = false;
    checklistState.profile = true;
    checklistState.occupy = true;
    saveChecklist();
    saveMessState(true);
    renderAll();
  }

  function leaveMySeat() {
    const mySeatId = findMyOccupiedSeatId();
    if (!mySeatId) return;

    vacateSeatInternal(mySeatId, "left");
    isSwitchingSeat = false;
    checklistState.leave = true;
    saveChecklist();
    saveMessState(true);
    renderAll();

    showToast(`Seat ${mySeatId} is now VACANT and visible to other students!`, "success");
  }

  function extendMySeat(extraMins = 10) {
    const mySeatId = findMyOccupiedSeatId();
    if (!mySeatId) return;
    const entry = messState.seats[mySeatId];
    if (!entry || !entry.occupant) return;
    entry.occupant.durationMins += extraMins;
    saveMessState(true);
    renderAll();
    showToast(`Extended dining time on ${mySeatId} by +${extraMins} minutes.`, "info");
  }

  function findNearestVacantSeat() {
    const preferredZones = activeZone === "all" ? ["A", "B", "C"] : [activeZone];
    for (const zId of preferredZones) {
      const candidate = SEAT_CATALOG.find(
        (meta) => meta.zoneId === zId && !messState.seats[meta.seatId].occupant
      );
      if (candidate) return candidate.seatId;
    }
    const fallback = SEAT_CATALOG.find((meta) => !messState.seats[meta.seatId].occupant);
    return fallback ? fallback.seatId : null;
  }

  function handleQuickAssign() {
    const vacantId = findNearestVacantSeat();
    if (!vacantId) {
      showToast("The mess is currently 100% full! Join the Peak-Hour Waitlist or watch a seat.", "warning");
      return;
    }
    if (hasCompleteProfile()) {
      occupySeat(vacantId, currentStudent, 25);
    } else {
      openSeatActionModal(vacantId);
    }
  }

  // Modals
  function openSeatActionModal(seatId) {
    const meta = SEAT_META_BY_ID[seatId];
    const entry = messState.seats[seatId];
    if (!meta || !entry) return;

    activeModalSeatId = seatId;
    const mySeatId = findMyOccupiedSeatId();
    const occupant = entry.occupant;
    const isMine = occupant && currentStudent && occupant.studentId === currentStudent.studentId;

    if (!occupant) {
      dom.seatModalTitle.textContent = `Occupy ${meta.tableLabel} • Seat ${meta.seatCode}`;
      const moveNote = mySeatId
        ? `<p><strong>Switching seats:</strong> Confirming will move you from <strong>${escapeHtml(mySeatId)}</strong> and mark ${escapeHtml(mySeatId)} vacant for others.</p>`
        : `<p>Once you occupy this seat, it turns <strong>blue</strong> for you and <strong>red</strong> for other students until you leave.</p>`;

      dom.seatModalBody.innerHTML = `
        <div class="seat-summary-box">
          <strong>${escapeHtml(meta.zoneName)}</strong>
          ${moveNote}
        </div>
        <form id="modalOccupyForm" class="seat-action-form">
          <div class="form-field">
            <label for="modalStudentName">Student Name</label>
            <input id="modalStudentName" type="text" value="${escapeHtml(currentStudent.name)}" placeholder="e.g. Aarav Sharma" maxlength="32" required>
          </div>
          <div class="form-row">
            <div class="form-field">
              <label for="modalStudentRoll">Roll / ID No.</label>
              <input id="modalStudentRoll" type="text" value="${escapeHtml(currentStudent.roll)}" placeholder="e.g. 23CS104" maxlength="16" required>
            </div>
            <div class="form-field">
              <label for="modalStudentRoom">Hostel Room (Optional)</label>
              <input id="modalStudentRoom" type="text" value="${escapeHtml(currentStudent.room)}" placeholder="e.g. B-204" maxlength="14">
            </div>
          </div>
          <div class="form-field">
            <label for="modalDuration">Estimated Meal Duration</label>
            <select id="modalDuration">
              <option value="15">15 mins (Quick bite)</option>
              <option value="25" selected>25 mins (Standard meal)</option>
              <option value="40">40 mins (Group meal)</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-full">
            ${mySeatId ? `Move Here from ${escapeHtml(mySeatId)}` : "Confirm & Occupy Seat"}
          </button>
        </form>
      `;

      const form = document.getElementById("modalOccupyForm");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("modalStudentName").value.trim();
        const roll = document.getElementById("modalStudentRoll").value.trim();
        const room = document.getElementById("modalStudentRoom").value.trim();
        const duration = Number(document.getElementById("modalDuration").value);
        if (!name || !roll) return;
        closeDialogSafe(dom.seatActionModal);
        occupySeat(seatId, { ...currentStudent, name, roll, room }, duration);
      });
    } else if (isMine) {
      const elapsedMs = Date.now() - occupant.occupiedAt;
      const remainingMins = Math.max(1, Math.ceil(occupant.durationMins - elapsedMs / 60000));
      dom.seatModalTitle.textContent = `Your Seat • ${seatId}`;
      dom.seatModalBody.innerHTML = `
        <div class="seat-summary-box">
          <strong>${escapeHtml(meta.zoneName)} (${escapeHtml(meta.tableLabel)})</strong>
          <p>Seated for <strong>${formatDuration(elapsedMs)}</strong> • Est. ~${remainingMins} min remaining.</p>
          <p>Finished eating? Mark your seat vacant so waiting students can take it.</p>
        </div>
        <div class="modal-actions-stack">
          <button id="modalLeaveSeatBtn" type="button" class="btn btn-leave btn-full">
            Leave Seat (Mark Vacant for Others)
          </button>
          <button id="modalExtendSeatBtn" type="button" class="btn btn-ghost btn-full">
            Extend Time (+10 Mins)
          </button>
        </div>
      `;

      document.getElementById("modalLeaveSeatBtn").addEventListener("click", () => {
        closeDialogSafe(dom.seatActionModal);
        leaveMySeat();
      });
      document.getElementById("modalExtendSeatBtn").addEventListener("click", () => {
        closeDialogSafe(dom.seatActionModal);
        extendMySeat(10);
      });
    } else {
      const minsAgo = Math.max(0, Math.floor((Date.now() - occupant.occupiedAt) / 60000));
      const estFreeMins = Math.max(1, occupant.durationMins - minsAgo);
      const isWatching = watchedSeats.includes(seatId);

      dom.seatModalTitle.textContent = `Occupied • ${seatId}`;
      dom.seatModalBody.innerHTML = `
        <div class="seat-summary-box">
          <strong>Occupied by ${escapeHtml(occupant.name)} (${escapeHtml(occupant.roll)})</strong>
          ${occupant.room ? `<p>Hostel Room: ${escapeHtml(occupant.room)}</p>` : ""}
          <p>Seated <strong>${minsAgo} min${minsAgo === 1 ? "" : "s"} ago</strong> • Est. free in <strong>~${estFreeMins} mins</strong>.</p>
        </div>
        <div class="modal-actions-stack">
          <button id="modalWatchSeatBtn" type="button" class="btn ${isWatching ? "btn-danger-outline" : "btn-primary"} btn-full">
            ${isWatching ? "Cancel Vacancy Alert for This Seat" : "Notify Me When This Seat Becomes Vacant"}
          </button>
        </div>
      `;

      document.getElementById("modalWatchSeatBtn").addEventListener("click", () => {
        if (watchedSeats.includes(seatId)) {
          watchedSeats = watchedSeats.filter((id) => id !== seatId);
          showToast(`Stopped watching ${seatId}.`, "info");
        } else {
          watchedSeats.push(seatId);
          showToast(`We'll alert you the moment ${seatId} becomes vacant!`, "success");
        }
        saveWatchedSeats();
        closeDialogSafe(dom.seatActionModal);
      });
    }

    openDialogSafe(dom.seatActionModal);
  }

  function openProfileModal() {
    dom.studentNameInput.value = currentStudent.name || "";
    dom.studentRollInput.value = currentStudent.roll || "";
    dom.studentRoomInput.value = currentStudent.room || "";
    renderPersonaList();
    openDialogSafe(dom.profileModal);
  }

  function renderPersonaList() {
    dom.personaList.innerHTML = PERSONA_PRESETS.map((p) => {
      const isActive = currentStudent.studentId === p.studentId;
      return `
        <button type="button" class="persona-btn ${isActive ? "active" : ""}" data-persona-id="${escapeHtml(p.studentId)}">
          <span>${escapeHtml(p.name)} • ${escapeHtml(p.roll)} (${escapeHtml(p.room)})</span>
          <span>${isActive ? "Active View" : "Switch →"}</span>
        </button>
      `;
    }).join("");

    dom.personaList.querySelectorAll(".persona-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = PERSONA_PRESETS.find((p) => p.studentId === btn.dataset.personaId);
        if (!preset) return;
        isSwitchingSeat = false;
        setCurrentStudent(preset, false);
        closeDialogSafe(dom.profileModal);
        showToast(`Switched view to ${preset.name} (${preset.roll}).`, "info");
      });
    });
  }

  // Beginner Tour
  function renderTourStep() {
    const step = TOUR_STEPS[tourIndex];
    dom.tourStepBadge.textContent = `Step ${tourIndex + 1} of ${TOUR_STEPS.length}`;
    dom.tourIllustration.textContent = step.icon;
    dom.tourTitle.textContent = step.title;
    dom.tourBody.textContent = step.body;

    dom.tourDots.innerHTML = TOUR_STEPS.map(
      (_, i) => `<span class="tour-dot ${i === tourIndex ? "active" : ""}"></span>`
    ).join("");

    dom.tourPrevBtn.disabled = tourIndex === 0;
    dom.tourPrevBtn.style.visibility = tourIndex === 0 ? "hidden" : "visible";
    dom.tourNextBtn.textContent = tourIndex === TOUR_STEPS.length - 1 ? "Try It Now" : "Next Step";
  }

  function openTour(startStep = 0) {
    tourIndex = startStep;
    renderTourStep();
    openDialogSafe(dom.tourModal);
  }

  function closeTour() {
    try {
      localStorage.setItem(STORAGE_KEYS.TOUR_SEEN, "1");
    } catch {
      // Ignore
    }
    closeDialogSafe(dom.tourModal);
  }

  function openDialogSafe(dlg) {
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  }

  function closeDialogSafe(dlg) {
    if (dlg && dlg.open) {
      dlg.close();
    }
  }

  // Rendering
  function renderHeader() {
    dom.mealSessionSelect.value = messState.mealSession || "lunch";
    if (hasCompleteProfile()) {
      dom.profileBtnText.textContent = `${currentStudent.name.split(" ")[0]} • ${currentStudent.roll}`;
    } else {
      dom.profileBtnText.textContent = "Set Student ID";
    }
  }

  function renderChecklist() {
    if (checklistState.dismissed) {
      dom.beginnerChecklist.hidden = true;
      return;
    }
    dom.beginnerChecklist.hidden = false;
    dom.checkStepProfile.classList.toggle("is-done", Boolean(checklistState.profile));
    dom.checkStepOccupy.classList.toggle("is-done", Boolean(checklistState.occupy));
    dom.checkStepLeave.classList.toggle("is-done", Boolean(checklistState.leave));
  }

  function renderMySeatBanner() {
    const mySeatId = findMyOccupiedSeatId();
    if (!mySeatId) {
      dom.notSeatedView.hidden = false;
      dom.activeSeatedView.hidden = true;
      isSwitchingSeat = false;
      return;
    }

    const meta = SEAT_META_BY_ID[mySeatId];
    const occupant = messState.seats[mySeatId].occupant;
    dom.notSeatedView.hidden = true;
    dom.activeSeatedView.hidden = false;

    dom.mySeatTitle.textContent = `${meta.tableLabel} • Seat ${meta.seatCode} (${meta.zoneName})`;
    dom.mySeatStudentTag.textContent = `${occupant.name} • ${occupant.roll}`;
    dom.switchSeatBtn.setAttribute("aria-pressed", String(isSwitchingSeat));
    dom.switchModeNotice.hidden = !isSwitchingSeat;
    updateMySeatTimer();
  }

  function updateMySeatTimer() {
    const mySeatId = findMyOccupiedSeatId();
    if (!mySeatId) return;
    const occupant = messState.seats[mySeatId].occupant;
    if (!occupant) return;
    const elapsedMs = Date.now() - occupant.occupiedAt;
    const remainingMins = Math.max(0, Math.ceil(occupant.durationMins - elapsedMs / 60000));
    dom.mySeatTimer.textContent = `Seated ${formatDuration(elapsedMs)} • ~${remainingMins}m remaining`;
  }

  function renderStats() {
    const total = SEAT_CATALOG.length;
    let occupiedCount = 0;
    for (const entry of Object.values(messState.seats)) {
      if (entry.occupant) occupiedCount += 1;
    }
    const vacantCount = total - occupiedCount;
    const pct = Math.round((occupiedCount / total) * 100);

    let groupTables = 0;
    for (const zone of ZONES) {
      for (const table of zone.tables) {
        let tableFree = 0;
        for (let i = 1; i <= table.seatsCount; i += 1) {
          if (!messState.seats[`${table.id}-S${i}`].occupant) tableFree += 1;
        }
        if (tableFree >= 3) groupTables += 1;
      }
    }

    dom.statVacantCount.textContent = String(vacantCount);
    dom.statOccupiedCount.textContent = String(occupiedCount);
    dom.statTotalSub.textContent = `Out of ${total} total seats`;
    dom.statGroupTables.textContent = String(groupTables);

    let crowdText = "Low Rush";
    let waitEst = "No wait";
    let barColor = "#10b981";
    if (pct >= 95) {
      crowdText = "Full";
      waitEst = "~8–12m wait";
      barColor = "#dc2626";
    } else if (pct >= 75) {
      crowdText = "Peak Rush";
      waitEst = "~3–5m wait";
      barColor = "#f59e0b";
    } else if (pct >= 45) {
      crowdText = "Moderate";
      waitEst = "Walk-in easy";
      barColor = "#3b82f6";
    }

    dom.statCrowdLabel.textContent = crowdText;
    dom.statWaitEst.textContent = waitEst;
    dom.statCrowdBar.style.width = `${pct}%`;
    dom.statCrowdBar.style.backgroundColor = barColor;
  }

  function renderSeatingMap() {
    const now = Date.now();
    const q = searchQuery.trim().toLowerCase();
    const mySeatId = findMyOccupiedSeatId();

    const visibleZones = activeZone === "all" ? ZONES : ZONES.filter((z) => z.id === activeZone);
    let renderedTablesTotal = 0;

    const htmlParts = [];

    for (const zone of visibleZones) {
      const zoneTablesHtml = [];
      let zoneFreeSeats = 0;
      let zoneTotalSeats = 0;

      for (const table of zone.tables) {
        const seats = [];
        let tableFree = 0;
        let hasJustVacated = false;
        let matchesQuery = !q;

        for (let i = 1; i <= table.seatsCount; i += 1) {
          const seatId = `${table.id}-S${i}`;
          const entry = messState.seats[seatId];
          const isJustVacated = Boolean(!entry.occupant && entry.justVacatedAt && now - entry.justVacatedAt < JUST_VACATED_MS);
          if (!entry.occupant) tableFree += 1;
          if (isJustVacated) hasJustVacated = true;

          const occText = entry.occupant ? `${entry.occupant.name} ${entry.occupant.roll}`.toLowerCase() : "";
          const seatMatch =
            q &&
            (seatId.toLowerCase().includes(q) ||
              table.id.toLowerCase().includes(q) ||
              occText.includes(q));
          if (seatMatch) matchesQuery = true;

          seats.push({
            seatId,
            seatCode: `S${i}`,
            entry,
            isJustVacated,
            isSearchMatch: Boolean(seatMatch)
          });
        }

        zoneFreeSeats += tableFree;
        zoneTotalSeats += table.seatsCount;

        // Availability filters
        if (activeAvailability === "vacant" && tableFree === 0) continue;
        if (activeAvailability === "just-vacated" && !hasJustVacated) continue;
        if (activeAvailability === "group-2" && tableFree < 2) continue;
        if (activeAvailability === "group-4" && tableFree < 4) continue;
        if (!matchesQuery) continue;

        renderedTablesTotal += 1;
        const half = table.seatsCount / 2;
        const topSeats = seats.slice(0, half);
        const bottomSeats = seats.slice(half);

        const renderChair = (s, posClass) => {
          const occupant = s.entry.occupant;
          const isMine = occupant && currentStudent && occupant.studentId === currentStudent.studentId;
          let stateClass = "is-vacant";
          let labelText = "Free";

          if (isMine) {
            stateClass = "is-mine";
            labelText = "YOU";
          } else if (occupant) {
            stateClass = "is-occupied";
            labelText = occupant.name.split(" ")[0];
          } else if (s.isJustVacated) {
            stateClass = "is-vacant is-just-vacated";
            labelText = "Free Now";
          }

          const searchClass = s.isSearchMatch ? "is-search-match" : "";
          const freeBadge = s.isJustVacated ? `<span class="seat-just-free-tag">FREE!</span>` : "";
          const ariaLabel = occupant
            ? `Seat ${s.seatId}, ${isMine ? "occupied by you" : `occupied by ${occupant.name}`}`
            : `Seat ${s.seatId}, vacant, click to occupy`;

          return `
            <button
              type="button"
              class="seat-btn ${posClass} ${stateClass} ${searchClass}"
              data-seat-id="${escapeHtml(s.seatId)}"
              aria-label="${escapeHtml(ariaLabel)}"
            >
              ${freeBadge}
              <span class="seat-code">${escapeHtml(s.seatCode)}</span>
              <span class="seat-label">${escapeHtml(labelText)}</span>
            </button>
          `;
        };

        zoneTablesHtml.push(`
          <div class="dining-table-unit" data-table-id="${escapeHtml(table.id)}">
            <div class="chair-row">
              ${topSeats.map((s) => renderChair(s, "chair-top")).join("")}
            </div>
            <div class="table-surface">
              <div>
                <span class="table-id">${escapeHtml(table.id)}</span>
                <span class="table-sub">${table.seatsCount}-Seater</span>
              </div>
              <span class="table-free-badge ${tableFree === 0 ? "is-full" : ""}">
                ${tableFree === 0 ? "Full" : `${tableFree}/${table.seatsCount} Free`}
              </span>
            </div>
            <div class="chair-row">
              ${bottomSeats.map((s) => renderChair(s, "chair-bottom")).join("")}
            </div>
          </div>
        `);
      }

      if (zoneTablesHtml.length > 0) {
        htmlParts.push(`
          <section class="zone-section" aria-label="${escapeHtml(zone.name)}">
            <div class="zone-header">
              <div>
                <h3 class="zone-title">${escapeHtml(zone.name)}</h3>
                <span class="table-sub">${escapeHtml(zone.subtitle)}</span>
              </div>
              <span class="zone-meta">${zoneFreeSeats} of ${zoneTotalSeats} seats free</span>
            </div>
            <div class="tables-grid">
              ${zoneTablesHtml.join("")}
            </div>
          </section>
        `);
      }
    }

    dom.seatingMap.innerHTML = htmlParts.join("");
    dom.emptyFilterState.hidden = renderedTablesTotal > 0;

    // Bind seat click handlers
    dom.seatingMap.querySelectorAll(".seat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const seatId = btn.dataset.seatId;
        const entry = messState.seats[seatId];
        if (!entry) return;

        if (isSwitchingSeat && mySeatId) {
          if (!entry.occupant && hasCompleteProfile()) {
            occupySeat(seatId, currentStudent, 25);
            return;
          }
          if (entry.occupant && seatId !== mySeatId) {
            showToast("That seat is occupied. Pick any green vacant seat to switch!", "warning");
            return;
          }
        }
        openSeatActionModal(seatId);
      });
    });
  }

  function renderActivityFeed() {
    if (!messState.activity || messState.activity.length === 0) {
      dom.activityFeed.innerHTML = `<li class="feed-item">No seat activity yet.</li>`;
      return;
    }

    dom.activityFeed.innerHTML = messState.activity.slice(0, 10).map((item) => {
      const seatEntry = item.seatId ? messState.seats[item.seatId] : null;
      const canQuickOccupy = item.type === "vacant" && seatEntry && !seatEntry.occupant;
      return `
        <li class="feed-item ${item.type === "vacant" ? "is-vacant-event" : ""}">
          <div class="feed-text">
            <span>${escapeHtml(item.message)}</span>
            <span class="feed-time">${formatClockTime(item.timestamp)}</span>
          </div>
          ${canQuickOccupy
            ? `<button type="button" class="btn btn-primary btn-sm feed-occupy-btn" data-seat-id="${escapeHtml(item.seatId)}">Occupy</button>`
            : ""}
        </li>
      `;
    }).join("");

    dom.activityFeed.querySelectorAll(".feed-occupy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const seatId = btn.dataset.seatId;
        if (hasCompleteProfile()) {
          occupySeat(seatId, currentStudent, 25);
        } else {
          openSeatActionModal(seatId);
        }
      });
    });
  }

  function renderMenu() {
    const session = messState.mealSession || "lunch";
    const menu = MEAL_MENUS[session] || MEAL_MENUS.lunch;
    dom.menuTitle.textContent = menu.title;
    dom.menuItemsList.innerHTML = menu.items.map((dish) => `<li>🍲 ${escapeHtml(dish)}</li>`).join("");
  }

  function renderWaitlist() {
    const list = messState.waitlist || [];
    dom.waitlistCountBadge.textContent = String(list.length);
    if (list.length === 0) {
      dom.waitlistList.innerHTML = `<p class="waitlist-empty">No groups waiting right now.</p>`;
      return;
    }

    dom.waitlistList.innerHTML = list.map((w) => `
      <li class="waitlist-item">
        <span><strong>${escapeHtml(w.name)}</strong> • ${w.size} seat${w.size > 1 ? "s" : ""}</span>
        <button type="button" class="btn-text waitlist-remove-btn" data-wl-id="${escapeHtml(w.id)}" aria-label="Remove from waitlist">✕</button>
      </li>
    `).join("");

    dom.waitlistList.querySelectorAll(".waitlist-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        messState.waitlist = messState.waitlist.filter((w) => w.id !== btn.dataset.wlId);
        saveMessState(true);
        renderWaitlist();
      });
    });
  }

  function renderAll() {
    renderHeader();
    renderChecklist();
    renderMySeatBanner();
    renderStats();
    renderSeatingMap();
    renderActivityFeed();
    renderMenu();
    renderWaitlist();
  }

  // Live Simulator & Maintenance Tick
  function runSimulationStep() {
    const now = Date.now();
    const myId = currentStudent ? currentStudent.studentId : null;
    const occupiedOthers = SEAT_CATALOG.filter((meta) => {
      const occ = messState.seats[meta.seatId].occupant;
      return occ && occ.studentId !== myId;
    });
    const vacantSeats = SEAT_CATALOG.filter((meta) => !messState.seats[meta.seatId].occupant);

    const shouldVacate = occupiedOthers.length > 8 && (Math.random() < 0.55 || vacantSeats.length < 8);
    if (shouldVacate && occupiedOthers.length > 0) {
      const pick = occupiedOthers[Math.floor(Math.random() * occupiedOthers.length)];
      vacateSeatInternal(pick.seatId, "left");
      saveMessState(true);
      renderAll();
    } else if (vacantSeats.length > 0) {
      const pick = vacantSeats[Math.floor(Math.random() * vacantSeats.length)];
      const usedIds = new Set(
        Object.values(messState.seats)
          .filter((s) => s.occupant)
          .map((s) => s.occupant.studentId)
      );
      const availableStu = SAMPLE_STUDENTS.find((s) => !usedIds.has(s.studentId)) || {
        studentId: `stu_sim_${Math.random().toString(36).slice(2, 6)}`,
        name: "Hostel Student",
        roll: `23HS${Math.floor(100 + Math.random() * 899)}`,
        room: "D-102"
      };
      messState.seats[pick.seatId].occupant = {
        ...availableStu,
        occupiedAt: now,
        durationMins: 25
      };
      messState.seats[pick.seatId].justVacatedAt = null;
      pushActivity("occupy", pick.seatId, `${availableStu.name} (${availableStu.roll}) occupied ${pick.seatId}.`);
      saveMessState(true);
      renderAll();
    }
  }

  function toggleSimulation() {
    if (simIntervalId) {
      clearInterval(simIntervalId);
      simIntervalId = null;
      dom.simulateToggleBtn.setAttribute("aria-pressed", "false");
      dom.simulateToggleBtn.textContent = "Live Sim: Off";
      showToast("Live demo simulator paused.", "info");
    } else {
      simIntervalId = setInterval(runSimulationStep, 4500);
      dom.simulateToggleBtn.setAttribute("aria-pressed", "true");
      dom.simulateToggleBtn.textContent = "Live Sim: On";
      showToast("Live demo simulator started — watch seats turn vacant & occupied!", "success");
      runSimulationStep();
    }
  }

  function runMaintenanceTick() {
    const now = Date.now();
    let changed = false;

    for (const meta of SEAT_CATALOG) {
      const entry = messState.seats[meta.seatId];
      if (entry.justVacatedAt && now - entry.justVacatedAt >= JUST_VACATED_MS) {
        entry.justVacatedAt = null;
        changed = true;
      }
      if (entry.occupant) {
        const maxMs = entry.occupant.durationMins * 60 * 1000 + STALE_GRACE_MS;
        if (now - entry.occupant.occupiedAt > maxMs) {
          vacateSeatInternal(meta.seatId, "auto");
          changed = true;
        }
      }
    }

    if (changed) {
      saveMessState(true);
      renderStats();
      renderSeatingMap();
      renderActivityFeed();
      renderMySeatBanner();
    } else {
      updateMySeatTimer();
    }
  }

  // Event Binding
  function bindEvents() {
    dom.mealSessionSelect.addEventListener("change", (e) => {
      messState.mealSession = e.target.value;
      saveMessState(true);
      renderMenu();
    });

    dom.openTourBtn.addEventListener("click", () => openTour(0));
    dom.tourPrevBtn.addEventListener("click", () => {
      if (tourIndex > 0) {
        tourIndex -= 1;
        renderTourStep();
      }
    });
    dom.tourNextBtn.addEventListener("click", () => {
      if (tourIndex < TOUR_STEPS.length - 1) {
        tourIndex += 1;
        renderTourStep();
      } else {
        closeTour();
      }
    });
    dom.tourSkipBtn.addEventListener("click", closeTour);

    dom.simulateToggleBtn.addEventListener("click", toggleSimulation);

    dom.resetDemoBtn.addEventListener("click", () => {
      messState = createSeededMessState();
      isSwitchingSeat = false;
      saveMessState(true);
      renderAll();
      showToast("Mess floor plan reset to default demo state.", "info");
    });

    dom.profileBtn.addEventListener("click", openProfileModal);
    dom.profileModalCloseBtn.addEventListener("click", () => closeDialogSafe(dom.profileModal));
    dom.seatModalCloseBtn.addEventListener("click", () => closeDialogSafe(dom.seatActionModal));

    dom.profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = dom.studentNameInput.value.trim();
      const roll = dom.studentRollInput.value.trim();
      const room = dom.studentRoomInput.value.trim();
      if (!name || !roll) return;
      setCurrentStudent({ ...currentStudent, name, roll, room }, true);
      closeDialogSafe(dom.profileModal);
      showToast(`Profile saved: ${name} (${roll.toUpperCase()}).`, "success");
    });

    // Checklist interactions
    dom.dismissChecklistBtn.addEventListener("click", () => {
      checklistState.dismissed = true;
      saveChecklist();
      renderChecklist();
    });

    dom.checkStepProfile.addEventListener("click", () => {
      if (!checklistState.profile) openProfileModal();
    });
    dom.checkStepOccupy.addEventListener("click", () => {
      dom.seatingMap.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    dom.checkStepLeave.addEventListener("click", () => {
      const mySeatId = findMyOccupiedSeatId();
      if (mySeatId) {
        leaveMySeat();
      } else {
        showToast("Occupy a green seat first, then click 'Leave Seat' when done!", "info");
      }
    });

    // Active seat banner actions
    dom.quickAssignBtn.addEventListener("click", handleQuickAssign);
    dom.leaveMySeatBtn.addEventListener("click", leaveMySeat);

    dom.locateMySeatBtn.addEventListener("click", () => {
      const mySeatId = findMyOccupiedSeatId();
      if (!mySeatId) return;
      activeZone = "all";
      activeAvailability = "all";
      searchQuery = "";
      dom.availabilityFilter.value = "all";
      dom.seatSearchInput.value = "";
      dom.clearSearchBtn.hidden = true;
      dom.zoneTabs.querySelectorAll(".zone-tab").forEach((t) => {
        const isAll = t.dataset.zone === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      renderSeatingMap();
      const btn = dom.seatingMap.querySelector(`[data-seat-id="${mySeatId}"]`);
      if (btn) {
        btn.scrollIntoView({ behavior: "smooth", block: "center" });
        btn.classList.add("is-located");
        setTimeout(() => btn.classList.remove("is-located"), 2600);
      }
    });

    dom.switchSeatBtn.addEventListener("click", () => {
      isSwitchingSeat = !isSwitchingSeat;
      renderMySeatBanner();
      if (isSwitchingSeat) {
        showToast("Switch mode ON: Click any green vacant seat on the map to move there!", "info");
        dom.seatingMap.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Zone & Filter Controls
    dom.zoneTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".zone-tab");
      if (!tab) return;
      activeZone = tab.dataset.zone;
      dom.zoneTabs.querySelectorAll(".zone-tab").forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("active", selected);
        t.setAttribute("aria-selected", String(selected));
      });
      renderSeatingMap();
    });

    dom.availabilityFilter.addEventListener("change", (e) => {
      activeAvailability = e.target.value;
      renderSeatingMap();
    });

    dom.seatSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      dom.clearSearchBtn.hidden = searchQuery.length === 0;
      renderSeatingMap();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      dom.seatSearchInput.value = "";
      dom.clearSearchBtn.hidden = true;
      renderSeatingMap();
    });

    dom.resetFiltersBtn.addEventListener("click", () => {
      activeZone = "all";
      activeAvailability = "all";
      searchQuery = "";
      dom.availabilityFilter.value = "all";
      dom.seatSearchInput.value = "";
      dom.clearSearchBtn.hidden = true;
      dom.zoneTabs.querySelectorAll(".zone-tab").forEach((t) => {
        const isAll = t.dataset.zone === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      renderSeatingMap();
    });

    // Waitlist Form
    dom.waitlistForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = dom.waitlistName.value.trim();
      const size = Number(dom.waitlistSize.value) || 1;
      if (!name) return;
      messState.waitlist.push({
        id: `wl_${Date.now()}`,
        name,
        size,
        joinedAt: Date.now()
      });
      dom.waitlistName.value = "";
      saveMessState(true);
      renderWaitlist();
      showToast(`Added ${name} (${size} seat${size > 1 ? "s" : ""}) to the peak-hour waitlist.`, "success");
    });

    // Cross-Tab Sync
    if (channel) {
      channel.addEventListener("message", (event) => {
        if (event.data && event.data.type === "STATE_UPDATED" && event.data.senderTab !== tabId) {
          messState = loadMessState();
          renderAll();
        }
      });
    }

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEYS.MESS_STATE) {
        messState = loadMessState();
        renderAll();
      }
    });

    window.addEventListener("beforeunload", () => {
      const tabs = safeGetJson(localStorage, STORAGE_KEYS.OPEN_TABS, {});
      delete tabs[tabId];
      safeSetJson(localStorage, STORAGE_KEYS.OPEN_TABS, tabs);
    });
  }

  // Initialization
  function init() {
    messState = loadMessState();
    initStudentIdentity();
    loadChecklist();
    loadWatchedSeats();
    bindEvents();
    renderAll();

    setInterval(runMaintenanceTick, 1000);
    setInterval(updateTabHeartbeat, 3000);

    let tourSeen = false;
    try {
      tourSeen = localStorage.getItem(STORAGE_KEYS.TOUR_SEEN) === "1";
    } catch {
      tourSeen = false;
    }
    if (!tourSeen) {
      setTimeout(() => openTour(0), 400);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
