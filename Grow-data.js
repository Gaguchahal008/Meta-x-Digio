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
    assignments: [],
    notices: [],
    events: [],
    timetable: [],
    seating: [],
    libraryBooks: [],
    hostel: [],
    houses: [],
    certificates: [],
    exams: [],
    aiThreads: {}
  });

  window.GrowStore = {
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultDb();
        return { ...defaultDb(), ...JSON.parse(raw) };
      } catch {
        return defaultDb();
      }
    },
    save(data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        // Ignore storage quota errors in restricted browsers
      }
    },
    exportJson(data) {
      return JSON.stringify(data, null, 2);
    },
    importJson(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid JSON backup");
      }
      const merged = { ...defaultDb(), ...parsed };
      this.save(merged);
      return merged;
    }
  };
})();
