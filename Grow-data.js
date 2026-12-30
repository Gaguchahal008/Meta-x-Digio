(() => {
  const STORAGE_KEY = "growx_schools_v1";

  window.ADMIN_EMAIL = "Admin@grow";
  window.ADMIN_PASS = "admin123plays";

  window.CLASSES = [
    "Nursery", "LKG", "UKG",
    "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
    "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
    "Class 11", "Class 12"
  ];
  window.JUNIOR_CLASSES = new Set([
    "Nursery", "LKG", "UKG",
    "Class 1", "Class 2", "Class 3", "Class 4", "Class 5"
  ]);

  window.DEFAULT_AI_STUDIO_KEY = "";
  window.FAST_GEMINI_MODELS = ["gemini-2.5-flash"];

  const defaultDb = () => ({
    session: null,
    selectedClass: "",
    selectedDate: new Date().toISOString().slice(0, 10),
    schools: {},
    users: [],
    studentsFee: {},
    attendance: {},
    holidays: [],
    studyMaterials: [],
    certificates: [],
    assignments: [],
    notices: [],
    events: [],
    timetable: [],
    seating: [],
    libraryBooks: [],
    hostel: [],
    houses: [],
    exams: [],
    lists: [],
    aiThreads: {},
    aiApiKey: ""
  });

  const normalizeDb = (parsed) => {
    const base = defaultDb();
    const src = parsed && typeof parsed === "object" ? parsed : {};
    return {
      ...base,
      ...src,
      schools: src.schools && typeof src.schools === "object" ? src.schools : {},
      users: Array.isArray(src.users) ? src.users : [],
      studentsFee: src.studentsFee && typeof src.studentsFee === "object" ? src.studentsFee : {},
      attendance: src.attendance && typeof src.attendance === "object" ? src.attendance : {},
      holidays: Array.isArray(src.holidays) ? src.holidays : [],
      studyMaterials: Array.isArray(src.studyMaterials) ? src.studyMaterials : [],
      certificates: Array.isArray(src.certificates) ? src.certificates : [],
      assignments: Array.isArray(src.assignments) ? src.assignments : [],
      notices: Array.isArray(src.notices) ? src.notices : [],
      events: Array.isArray(src.events) ? src.events : [],
      timetable: Array.isArray(src.timetable) ? src.timetable : [],
      seating: Array.isArray(src.seating) ? src.seating : [],
      libraryBooks: Array.isArray(src.libraryBooks) ? src.libraryBooks : [],
      hostel: Array.isArray(src.hostel) ? src.hostel : [],
      houses: Array.isArray(src.houses) ? src.houses : [],
      exams: Array.isArray(src.exams) ? src.exams : [],
      lists: Array.isArray(src.lists) ? src.lists : [],
      aiThreads: src.aiThreads && typeof src.aiThreads === "object" ? src.aiThreads : {},
      aiApiKey: typeof src.aiApiKey === "string" ? src.aiApiKey : ""
    };
  };

  window.GrowStore = {
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultDb();
        return normalizeDb(JSON.parse(raw));
      } catch {
        return defaultDb();
      }
    },
    save(data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeDb(data)));
      } catch {}
    },
    exportJson(data) {
      return JSON.stringify(normalizeDb(data), null, 2);
    },
    importJson(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON backup");
      const merged = normalizeDb(parsed);
      this.save(merged);
      return merged;
    }
  };
})();
