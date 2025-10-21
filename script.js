// بيانات افتراضية للمرضى
let patients = [
  { name: "أحمد علي", phone: "01012345678", notes: "حشو ضرس" },
  { name: "منى محمد", phone: "01198765432", notes: "تنظيف أسنان" },
  { name: "سعيد حسن", phone: "01234567890", notes: "خلع ضرس العقل" },
  { name: "هالة إبراهيم", phone: "01099887766", notes: "تقويم أسنان" },
  { name: "يوسف سامي", phone: "01111222333", notes: "فحص دوري" }
];

// بيانات افتراضية للمواعيد
let appointments = [
  { name: "أحمد علي", time: "2025-10-21T10:00" },
  { name: "منى محمد", time: "2025-10-21T12:00" },
  { name: "هالة إبراهيم", time: "2025-10-21T15:00" }
];

// عناصر من الصفحة
const patientForm = document.getElementById("patientForm");
const patientTable = document.getElementById("patientTable");
const patientCount = document.getElementById("patientCount");

const appointmentForm = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");
const appointmentCount = document.getElementById("appointmentCount");

// إضافة مريض جديد
if (patientForm) {
  patientForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (name && phone) {
      patients.push({ name, phone, notes });
      renderPatients();
      patientForm.reset();
    }
  });
}

// عرض المرضى
function renderPatients() {
  if (!patientTable) return;
  patientTable.innerHTML = "";
  patients.forEach((p, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.phone}</td>
      <td>${p.notes}</td>
      <td>
        <button onclick="editPatient(${i})">✏️</button>
        <button onclick="deletePatient(${i})">🗑️</button>
      </td>
    `;
    patientTable.appendChild(row);
  });

  if (patientCount) patientCount.textContent = patients.length;
}

// تعديل مريض
function editPatient(index) {
  const p = patients[index];
  document.getElementById("name").value = p.name;
  document.getElementById("phone").value = p.phone;
  document.getElementById("notes").value = p.notes;
  deletePatient(index);
}

// حذف مريض
function deletePatient(index) {
  patients.splice(index, 1);
  renderPatients();
}

// إضافة موعد جديد
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("appointmentName").value.trim();
    const time = document.getElementById("appointmentTime").value;

    if (name && time) {
      appointments.push({ name, time });
      renderAppointments();
      appointmentForm.reset();
    }
  });
}

// عرض المواعيد
function renderAppointments() {
  if (!appointmentList) return;
  appointmentList.innerHTML = "";
  appointments.forEach((a) => {
    const li = document.createElement("li");
    li.textContent = `${a.name} - ${new Date(a.time).toLocaleString("ar-EG")}`;
    appointmentList.appendChild(li);
  });

  if (appointmentCount) appointmentCount.textContent = appointments.length;
}

// تشغيل العرض التلقائي عند تحميل الصفحات
if (patientTable) renderPatients();
if (appointmentList) renderAppointments();
if (patientCount) patientCount.textContent = patients.length;
if (appointmentCount) appointmentCount.textContent = appointments.length;
