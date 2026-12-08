// =========================================================
// منطق صفحة أجهزة النادي - بحث، تصنيف، إضافة جهاز، وجدولة سريعة
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("machinesGrid");
  const searchInput = document.getElementById("machineSearch");
  const catFilter = document.getElementById("machineCategoryFilter");
  const emptyAlert = document.getElementById("emptyMachinesAlert");
  const addMachineForm = document.getElementById("addCustomMachineForm");
  const quickAssignForm = document.getElementById("quickAssignForm");
  const quickMachineSelect = document.getElementById("quickMachineSelect");

  if (!grid) return;

  function fillQuickMachineDropdown() {
    if (!quickMachineSelect) return;
    const all = getAllMachines();
    quickMachineSelect.innerHTML = all
      .map((m) => `<option value="${m.id}">${m.name} (${m.category})</option>`)
      .join("");
  }

  function renderMachines() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const selectedCat = catFilter ? catFilter.value : "الكل";
    const allMachines = getAllMachines();

    const filtered = allMachines.filter((m) => {
      const matchCat = selectedCat === "الكل" || m.category === selectedCat;
      const matchText =
        m.name.toLowerCase().includes(query) ||
        m.muscle.toLowerCase().includes(query) ||
        m.category.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    if (emptyAlert) {
      emptyAlert.classList.toggle("d-none", filtered.length > 0);
    }

    grid.innerHTML = filtered
      .map(
        (m) => `
          <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <div class="card h-100">
              <img
                src="${m.image}"
                class="card-img-top machine-img img-fluid"
                alt="${m.name}"
                onerror="this.src='https://placehold.co/600x360/111827/00d2ff?text=Gym+Machine';"
              >
              <div class="card-body d-flex flex-column">
                <span class="badge bg-primary align-self-start mb-2">${m.category}</span>
                <h6 class="fw-bold mb-1">${m.name}</h6>
                <p class="small text-secondary mb-2"><strong>العضلة:</strong> ${m.muscle}</p>
                <p class="small text-secondary flex-grow-1 mb-3">${m.tip}</p>
                <div class="small text-info mb-2">
                  <i class="bi bi-image"></i> ملف الصورة: <code>${m.image}</code>
                </div>
                <button
                  type="button"
                  class="btn btn-neon btn-sm w-100 select-for-schedule-btn"
                  data-machine-id="${m.id}"
                >
                  <i class="bi bi-calendar-plus"></i> أضف للجدول اليومي / الأسبوعي
                </button>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderMachines);
  }

  if (catFilter) {
    catFilter.addEventListener("change", renderMachines);
  }

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".select-for-schedule-btn");
    if (!btn) return;
    const mId = btn.getAttribute("data-machine-id");
    if (quickMachineSelect) {
      quickMachineSelect.value = mId;
    }
    const modalEl = document.getElementById("quickAssignModal");
    if (modalEl && window.bootstrap) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  });

  if (addMachineForm) {
    addMachineForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("newMachineName");
      const catInput = document.getElementById("newMachineCategory");
      const muscleInput = document.getElementById("newMachineMuscle");
      const imgInput = document.getElementById("newMachineImage");
      const tipInput = document.getElementById("newMachineTip");

      const nameVal = nameInput.value.trim();
      if (!nameVal) return;

      let imgFile = (imgInput.value || "").trim();
      if (!imgFile) {
        const slug = nameVal
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        imgFile = `img/${slug || "custom-machine"}.jpg`;
      } else if (!imgFile.startsWith("img/")) {
        imgFile = `img/${imgFile}`;
      }

      saveCustomMachine({
        id: Date.now(),
        name: nameVal,
        category: catInput.value,
        muscle: (muscleInput.value || "تمارين النادي").trim(),
        image: imgFile,
        tip: (tipInput.value || "نفّذ التمرين بثبات وتحكم كامل.").trim()
      });

      addMachineForm.reset();
      fillQuickMachineDropdown();
      renderMachines();

      const alertEl = document.getElementById("customMachineSuccess");
      if (alertEl) {
        alertEl.classList.remove("d-none");
        setTimeout(() => alertEl.classList.add("d-none"), 2500);
      }
    });
  }

  if (quickAssignForm) {
    quickAssignForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const dayVal = document.getElementById("quickDaySelect").value;
      const machineIdVal = document.getElementById("quickMachineSelect").value;
      const setsVal = document.getElementById("quickSetsInput").value;
      const repsVal = document.getElementById("quickRepsInput").value;
      const notesVal = document.getElementById("quickNotesInput").value;

      addWorkoutToDay(dayVal, machineIdVal, setsVal, repsVal, notesVal);

      const modalEl = document.getElementById("quickAssignModal");
      if (modalEl && window.bootstrap) {
        const instance = bootstrap.Modal.getInstance(modalEl);
        if (instance) instance.hide();
      }

      const toastBox = document.getElementById("assignedAlert");
      if (toastBox) {
        toastBox.classList.remove("d-none");
        setTimeout(() => toastBox.classList.add("d-none"), 2500);
      }
    });
  }

  fillQuickMachineDropdown();
  renderMachines();
});
