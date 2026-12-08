// =========================================================
// منطق الصفحة الرئيسية - ملخص الأسبوع وجدول اليوم السريع
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const schedule = getSchedule();
  const allMachines = getAllMachines();
  const todayName = getTodayArabicDay();

  const totalMachinesEl = document.getElementById("statTotalMachines");
  const weeklyWorkoutsEl = document.getElementById("statWeeklyWorkouts");
  const todayWorkoutsEl = document.getElementById("statTodayWorkouts");
  const todayDayLabel = document.getElementById("todayDayLabel");
  const todayPreviewList = document.getElementById("todayPreviewList");

  let weeklyCount = 0;
  DAYS_OF_WEEK.forEach((d) => {
    weeklyCount += (schedule[d] || []).length;
  });

  if (totalMachinesEl) totalMachinesEl.textContent = allMachines.length;
  if (weeklyWorkoutsEl) weeklyWorkoutsEl.textContent = weeklyCount;
  if (todayWorkoutsEl) todayWorkoutsEl.textContent = (schedule[todayName] || []).length;
  if (todayDayLabel) todayDayLabel.textContent = todayName;

  if (todayPreviewList) {
    const list = schedule[todayName] || [];
    if (list.length === 0) {
      todayPreviewList.innerHTML = `
        <div class="alert alert-secondary mb-0">
          لا توجد تمارين مجدولة لليوم (${todayName}). يمكنك إضافة تمارينك من
          <a href="daily.html" class="alert-link">الجدول اليومي</a> أو
          <a href="weekly.html" class="alert-link">الجدول الأسبوعي</a>.
        </div>
      `;
    } else {
      todayPreviewList.innerHTML = list
        .map((item) => {
          const machine = findMachineById(item.machineId);
          return `
            <div class="col-md-6">
              <div class="card p-3 h-100">
                <div class="d-flex align-items-center gap-3">
                  <img
                    src="${machine.image}"
                    alt="${machine.name}"
                    class="rounded img-thumbnail"
                    style="width: 78px; height: 58px; object-fit: cover;"
                    onerror="this.src='https://placehold.co/160x110/111827/00d2ff?text=Gym+Gear';"
                  >
                  <div>
                    <span class="badge bg-info text-dark mb-1">${machine.category}</span>
                    <h6 class="fw-bold mb-1">${machine.name}</h6>
                    <div class="small text-secondary">
                      الجولات: <strong>${item.sets}</strong> | التكرار/المدة: <strong>${item.reps}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }
});
