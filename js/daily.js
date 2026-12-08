// =========================================================
// منطق صفحة الجدول اليومي - ترتيب تمرين اليوم وإنجازه
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const daySelector = document.getElementById("dailyDaySelector");
  const machineSelect = document.getElementById("dailyMachineSelect");
  const addForm = document.getElementById("dailyAddForm");
  const listContainer = document.getElementById("dailyWorkoutsList");
  const emptyBox = document.getElementById("dailyEmptyAlert");
  const summaryText = document.getElementById("dailySummaryBadge");

  if (!daySelector || !listContainer) return;

  daySelector.value = getTodayArabicDay();

  function populateMachines() {
    if (!machineSelect) return;
    const all = getAllMachines();
    machineSelect.innerHTML = all
      .map((m) => `<option value="${m.id}">${m.name} — ${m.category}</option>`)
      .join("");
  }

  function renderDailySchedule() {
    const selectedDay = daySelector.value;
    const schedule = getSchedule();
    const items = schedule[selectedDay] || [];
    const doneCount = items.filter((i) => i.done).length;

    if (summaryText) {
      summaryText.textContent = `${selectedDay}: ${items.length} تمارين (المنفذ: ${doneCount})`;
    }

    if (items.length === 0) {
      listContainer.innerHTML = "";
      if (emptyBox) emptyBox.classList.remove("d-none");
      return;
    }

    if (emptyBox) emptyBox.classList.add("d-none");

    listContainer.innerHTML = items
      .map((item, idx) => {
        const machine = findMachineById(item.machineId);
        const doneBadge = item.done
          ? `<span class="badge bg-success"><i class="bi bi-check-circle"></i> تم الإنجاز</span>`
          : `<span class="badge bg-warning text-dark"><i class="bi bi-clock"></i> بانتظار التنفيذ</span>`;

        return `
          <div class="col-12">
            <div class="card p-3 ${item.done ? "border-success" : ""}">
              <div class="row g-3 align-items-center">
                <div class="col-auto">
                  <span class="badge bg-dark border border-secondary fs-6">#${idx + 1}</span>
                </div>
                <div class="col-auto">
                  <img
                    src="${machine.image}"
                    alt="${machine.name}"
                    class="rounded img-thumbnail"
                    style="width: 96px; height: 68px; object-fit: cover;"
                    onerror="this.src='https://placehold.co/180x120/111827/00d2ff?text=Gym+Gear';"
                  >
                </div>
                <div class="col">
                  <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                    <h5 class="fw-bold mb-0">${machine.name}</h5>
                    <span class="badge bg-primary">${machine.category}</span>
                    ${doneBadge}
                  </div>
                  <div class="small text-secondary mb-1">
                    <strong>الجولات:</strong> ${item.sets} | <strong>التكرار / المدة:</strong> ${item.reps}
                  </div>
                  ${item.notes ? `<div class="small text-info"><i class="bi bi-sticky"></i> ملاحظة: ${item.notes}</div>` : ""}
                </div>
                <div class="col-12 col-md-auto d-flex gap-2">
                  <button
                    type="button"
                    class="btn btn-sm ${item.done ? "btn-outline-warning" : "btn-success"} toggle-done-btn"
                    data-id="${item.id}"
                  >
                    ${item.done ? "إلغاء الإنجاز" : "تم التمرين"}
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-danger delete-daily-btn"
                    data-id="${item.id}"
                  >
                    <i class="bi bi-trash"></i> حذف
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  daySelector.addEventListener("change", renderDailySchedule);

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dayVal = daySelector.value;
    const machineVal = machineSelect.value;
    const setsVal = document.getElementById("dailySetsInput").value;
    const repsVal = document.getElementById("dailyRepsInput").value;
    const notesVal = document.getElementById("dailyNotesInput").value;

    addWorkoutToDay(dayVal, machineVal, setsVal, repsVal, notesVal);
    document.getElementById("dailyNotesInput").value = "";
    renderDailySchedule();
  });

  listContainer.addEventListener("click", (event) => {
    const dayVal = daySelector.value;
    const doneBtn = event.target.closest(".toggle-done-btn");
    const delBtn = event.target.closest(".delete-daily-btn");

    if (doneBtn) {
      toggleWorkoutDone(dayVal, doneBtn.getAttribute("data-id"));
      renderDailySchedule();
    } else if (delBtn) {
      deleteWorkoutItem(dayVal, delBtn.getAttribute("data-id"));
      renderDailySchedule();
    }
  });

  populateMachines();
  renderDailySchedule();
});
