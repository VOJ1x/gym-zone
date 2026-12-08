// =========================================================
// منطق صفحة الجدول الأسبوعي - تنظيم الأسبوع كاملاً (السبت - الجمعة)
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("weeklyBoard");
  const quickForm = document.getElementById("weeklyAddForm");
  const machineSelect = document.getElementById("weeklyMachineSelect");
  const resetBtn = document.getElementById("resetScheduleBtn");

  if (!board) return;

  function fillMachines() {
    if (!machineSelect) return;
    const all = getAllMachines();
    machineSelect.innerHTML = all
      .map((m) => `<option value="${m.id}">${m.name} (${m.category})</option>`)
      .join("");
  }

  function renderWeeklyBoard() {
    const schedule = getSchedule();
    const todayName = getTodayArabicDay();

    board.innerHTML = DAYS_OF_WEEK.map((day) => {
      const dayItems = schedule[day] || [];
      const isToday = day === todayName;

      const rowsHtml =
        dayItems.length === 0
          ? `<div class="text-secondary small py-3 text-center">يوم راحة أو لا توجد تمارين مضافة</div>`
          : dayItems
              .map((item) => {
                const machine = findMachineById(item.machineId);
                return `
                  <div class="border border-secondary border-opacity-25 rounded-3 p-2 mb-2 bg-dark bg-opacity-50">
                    <div class="d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <div class="fw-bold small ${item.done ? "text-success" : "text-white"}">
                          ${item.done ? '<i class="bi bi-check-circle-fill text-success"></i> ' : ""}${machine.name}
                        </div>
                        <div class="text-secondary" style="font-size: 0.8rem;">
                          ${item.sets} جولات • ${item.reps}
                        </div>
                      </div>
                      <button
                        type="button"
                        class="btn btn-link text-danger p-0 weekly-del-btn"
                        data-day="${day}"
                        data-id="${item.id}"
                        title="حذف"
                      >
                        <i class="bi bi-x-circle"></i>
                      </button>
                    </div>
                  </div>
                `;
              })
              .join("");

      return `
        <div class="col-12 col-md-6 col-xl-4">
          <div class="card h-100 p-3 ${isToday ? "border-info" : ""}">
            <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-secondary border-opacity-25">
              <h5 class="fw-bold mb-0">
                ${day}
                ${isToday ? '<span class="badge bg-info text-dark ms-1">اليوم</span>' : ""}
              </h5>
              <span class="badge bg-secondary">${dayItems.length} تمارين</span>
            </div>
            <div class="flex-grow-1">
              ${rowsHtml}
            </div>
            <div class="mt-2 pt-2 border-top border-secondary border-opacity-25">
              <a href="daily.html" class="btn btn-outline-info btn-sm w-100">
                إدارة تمرين ${day}
              </a>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  if (quickForm) {
    quickForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const dayVal = document.getElementById("weeklyDaySelect").value;
      const machineVal = machineSelect.value;
      const setsVal = document.getElementById("weeklySetsInput").value;
      const repsVal = document.getElementById("weeklyRepsInput").value;
      const notesVal = document.getElementById("weeklyNotesInput").value;

      addWorkoutToDay(dayVal, machineVal, setsVal, repsVal, notesVal);
      document.getElementById("weeklyNotesInput").value = "";
      renderWeeklyBoard();
    });
  }

  board.addEventListener("click", (event) => {
    const delBtn = event.target.closest(".weekly-del-btn");
    if (!delBtn) return;
    const dayVal = delBtn.getAttribute("data-day");
    const idVal = delBtn.getAttribute("data-id");
    deleteWorkoutItem(dayVal, idVal);
    renderWeeklyBoard();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      resetDefaultSchedule();
      renderWeeklyBoard();
    });
  }

  fillMachines();
  renderWeeklyBoard();
});
