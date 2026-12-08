// =========================================================
// منطق صفحة تواصل معنا - التحقق من الحقول
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const sendBtn = document.getElementById("sendGymMessageBtn");
  if (!sendBtn) return;

  sendBtn.addEventListener("click", () => {
    const nameVal = document.getElementById("gymSenderName").value.trim();
    const emailVal = document.getElementById("gymSenderEmail").value.trim();
    const msgVal = document.getElementById("gymSenderMessage").value.trim();
    const errBox = document.getElementById("gymFormError");
    const okBox = document.getElementById("gymFormSuccess");

    const invalid = !nameVal || !emailVal || !emailVal.includes("@") || !msgVal;

    if (errBox) {
      errBox.textContent = invalid ? "يرجى تعبئة الاسم والبريد الإلكتروني الصحيح والرسالة." : "";
    }
    if (okBox) {
      okBox.classList.toggle("d-none", invalid);
    }

    if (!invalid) {
      document.getElementById("gymSenderName").value = "";
      document.getElementById("gymSenderEmail").value = "";
      document.getElementById("gymSenderMessage").value = "";
    }
  });
});
