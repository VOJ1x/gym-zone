// =========================================================
// إدارة الجدول الأسبوعي واليومي وأجهزة النادي في localStorage
// =========================================================

const DAYS_OF_WEEK = [
  "السبت",
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة"
];

const STORAGE_KEYS = {
  SCHEDULE: "gym_weekly_schedule_v1",
  CUSTOM_MACHINES: "gym_custom_machines_v1"
};

function getCustomMachines() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_MACHINES);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("خطأ في قراءة الأجهزة المضافة:", err);
    return [];
  }
}

function saveCustomMachine(machineObj) {
  const customList = getCustomMachines();
  customList.push(machineObj);
  localStorage.setItem(STORAGE_KEYS.CUSTOM_MACHINES, JSON.stringify(customList));
}

function getAllMachines() {
  return [...GYM_MACHINES, ...getCustomMachines()];
}

function getDefaultSchedule() {
  const schedule = {};
  DAYS_OF_WEEK.forEach((day) => {
    schedule[day] = [];
  });

  // جدول أسبوعي افتراضي جاهز للتعديل الفوري
  schedule["السبت"] = [
    { id: 101, day: "السبت", machineId: 19, sets: 4, reps: "10-12", notes: "إحماء 5 دقائق" },
    { id: 102, day: "السبت", machineId: 22, sets: 3, reps: "12", notes: "تحكم في النزول", done: false },
    { id: 103, day: "السبت", machineId: 30, sets: 3, reps: "12-15", notes: "", done: false }
  ];
  schedule["الأحد"] = [
    { id: 104, day: "الأحد", machineId: 25, sets: 4, reps: "10-12", notes: "سحب للصدر بثبات", done: false },
    { id: 105, day: "الأحد", machineId: 26, sets: 3, reps: "12", notes: "", done: false },
    { id: 106, day: "الأحد", machineId: 29, sets: 3, reps: "12", notes: "", done: false }
  ];
  schedule["الاثنين"] = [
    { id: 107, day: "الاثنين", machineId: 9, sets: 4, reps: "10-12", notes: "إحماء أرجل جيد", done: false },
    { id: 108, day: "الاثنين", machineId: 12, sets: 3, reps: "12-15", notes: "", done: false },
    { id: 109, day: "الاثنين", machineId: 16, sets: 4, reps: "15", notes: "", done: false }
  ];
  schedule["الثلاثاء"] = [
    { id: 110, day: "الثلاثاء", machineId: 1, sets: 1, reps: "25 دقيقة", notes: "كارديو متوسط الشدة", done: false },
    { id: 111, day: "الثلاثاء", machineId: 31, sets: 3, reps: "15", notes: "", done: false }
  ];
  schedule["الأربعاء"] = [
    { id: 112, day: "الأربعاء", machineId: 21, sets: 4, reps: "10", notes: "", done: false },
    { id: 113, day: "الأربعاء", machineId: 23, sets: 4, reps: "15", notes: "وزن خفيف وتكرار نظيف", done: false }
  ];
  schedule["الخميس"] = [
    { id: 114, day: "الخميس", machineId: 27, sets: 3, reps: "12", notes: "", done: false },
    { id: 115, day: "الخميس", machineId: 6, sets: 1, reps: "15 دقيقة", notes: "تجديف إنهاء الحصة", done: false }
  ];
  schedule["الجمعة"] = [];

  return schedule;
}

function getSchedule() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SCHEDULE);
    if (!raw) {
      const initial = getDefaultSchedule();
      saveSchedule(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    DAYS_OF_WEEK.forEach((day) => {
      if (!Array.isArray(parsed[day])) {
        parsed[day] = [];
      }
    });
    return parsed;
  } catch (err) {
    console.error("خطأ في قراءة الجدول:", err);
    return getDefaultSchedule();
  }
}

function saveSchedule(scheduleObj) {
  localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(scheduleObj));
  updateNavbarStats();
}

function addWorkoutToDay(day, machineId, sets, reps, notes) {
  const schedule = getSchedule();
  if (!schedule[day]) schedule[day] = [];

  schedule[day].push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    day,
    machineId: Number(machineId),
    sets: Number(sets) || 3,
    reps: (reps || "12").trim(),
    notes: (notes || "").trim(),
    done: false
  });

  saveSchedule(schedule);
}

function toggleWorkoutDone(day, itemId) {
  const schedule = getSchedule();
  if (!schedule[day]) return;

  schedule[day] = schedule[day].map((item) => {
    if (item.id === Number(itemId)) {
      return { ...item, done: !item.done };
    }
    return item;
  });

  saveSchedule(schedule);
}

function deleteWorkoutItem(day, itemId) {
  const schedule = getSchedule();
  if (!schedule[day]) return;

  schedule[day] = schedule[day].filter((item) => item.id !== Number(itemId));
  saveSchedule(schedule);
}

function resetDefaultSchedule() {
  const fresh = getDefaultSchedule();
  saveSchedule(fresh);
  return fresh;
}

function findMachineById(machineId) {
  const all = getAllMachines();
  return (
    all.find((m) => m.id === Number(machineId)) || {
      id: machineId,
      name: "جهاز تمرين",
      category: "عام",
      muscle: "عضلات مستهدفة",
      image: "img/default-machine.jpg",
      tip: "حافظ على الأداء الصحيح والتحكم بالوزن."
    }
  );
}

function getTodayArabicDay() {
  // JS getDay(): 0 = الأحد ... 6 = السبت
  const jsDay = new Date().getDay();
  const map = {
    6: "السبت",
    0: "الأحد",
    1: "الاثنين",
    2: "الثلاثاء",
    3: "الأربعاء",
    4: "الخميس",
    5: "الجمعة"
  };
  return map[jsDay] || "السبت";
}

function updateNavbarStats() {
  const schedule = getSchedule();
  const today = getTodayArabicDay();
  const todayCount = (schedule[today] || []).length;

  document.querySelectorAll(".today-count-badge").forEach((el) => {
    el.textContent = todayCount;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavbarStats();
});
