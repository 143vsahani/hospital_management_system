const BASE_URL = "http://localhost:8000";  // ✅ हमेशा backend port 8000

// Page load check
window.onload = () => {
  console.log("Page loaded, script running");
  alert("Script loaded! If you see this, JS is working.");
};

// Test backend connection
async function testConnection() {
  console.log("Test connection clicked");
  try {
    const response = await fetch(`${BASE_URL}/`);
    if (response.ok) {
      const data = await response.json();
      document.getElementById("connectionStatus").innerText = `✅ Connected! ${data.message}`;
    } else {
      document.getElementById("connectionStatus").innerText = `❌ Error: ${response.status}`;
    }
  } catch (error) {
    document.getElementById("connectionStatus").innerText = `❌ Error: ${error.message}`;
  }
}

// Patients
document.getElementById("patientForm").addEventListener("submit", async e => {
  e.preventDefault();
  console.log("Patient form submitted");

  const name = document.getElementById("pname").value.trim();
  const ageStr = document.getElementById("page").value.trim();
  const gender = document.getElementById("pgender").value.trim();
  const contact = document.getElementById("pcontact").value.trim();

  if (!name || !ageStr || !gender || !contact) {
    alert("All fields are required!");
    return;
  }

  const age = parseInt(ageStr);
  if (isNaN(age) || age <= 0) {
    alert("Age must be a valid positive number!");
    return;
  }

  const data = { name, age, gender, contact };
  console.log("Sending data:", data);

  try {
    const response = await fetch(`${BASE_URL}/patients/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    console.log("Response body:", result);

    alert(`✅ Patient Added! ID: ${result.id}`);
    getPatients(); // Refresh list
  } catch (error) {
    console.error("Error:", error);
    alert(`❌ Failed: ${error.message}`);
  }
});

async function getPatients() {
  try {
    const res = await fetch(`${BASE_URL}/patients/`);
    console.log("GET /patients status:", res.status);

    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

    const data = await res.json();
    console.log("Patients list:", data);

    document.getElementById("patientsList").textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("patientsList").textContent = `❌ ${error.message}`;
  }
}

// Doctors
const doctorForm = document.getElementById("doctorForm");
if (doctorForm) {
  doctorForm.addEventListener("submit", async e => {
    e.preventDefault();
    console.log("Doctor form submitted");

    const name = document.getElementById("dname").value.trim();
    const specialization = document.getElementById("dspec").value.trim();

    if (!name || !specialization) {
      alert("All fields are required for doctor!");
      return;
    }

    const data = { name, specialization };
    console.log("Sending doctor data:", data);

    try {
      const response = await fetch(`${BASE_URL}/doctors/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      console.log("Doctor POST status:", response.status);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log("Doctor response:", result);
      alert(`✅ Doctor Added! ID: ${result.id}`);
      getDoctors();
    } catch (error) {
      console.error("Doctor error:", error);
      alert(`❌ Failed: ${error.message}`);
    }
  });
}

async function getDoctors() {
  try {
    const res = await fetch(`${BASE_URL}/doctors/`);
    console.log("GET /doctors status:", res.status);
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    const data = await res.json();
    console.log("Doctors list:", data);
    document.getElementById("doctorsList").textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("doctorsList").textContent = `❌ ${error.message}`;
  }
}

// Appointments
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", async e => {
    e.preventDefault();
    console.log("Appointment form submitted");

    const patient_id = parseInt(document.getElementById("apatient").value, 10);
    const doctor_id = parseInt(document.getElementById("adoctor").value, 10);
    const date = document.getElementById("adate").value.trim();
    const time = document.getElementById("atime").value.trim();
    const status = document.getElementById("astatus").value.trim();

    if (!patient_id || !doctor_id || !date || !time || !status) {
      alert("All fields are required for appointment!");
      return;
    }

    const data = { patient_id, doctor_id, date, time, status };
    console.log("Sending appointment data:", data);

    try {
      const response = await fetch(`${BASE_URL}/appointments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      console.log("Appointment POST status:", response.status);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log("Appointment response:", result);
      alert(`✅ Appointment Booked! ID: ${result.id}`);
      getAppointments();
    } catch (error) {
      console.error("Appointment error:", error);
      alert(`❌ Failed: ${error.message}`);
    }
  });
}

async function getAppointments() {
  try {
    const res = await fetch(`${BASE_URL}/appointments/`);
    console.log("GET /appointments status:", res.status);
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    const data = await res.json();
    console.log("Appointments list:", data);
    document.getElementById("appointmentsList").textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("appointmentsList").textContent = `❌ ${error.message}`;
  }
}

// Prescriptions
const prescriptionForm = document.getElementById("prescriptionForm");
if (prescriptionForm) {
  prescriptionForm.addEventListener("submit", async e => {
    e.preventDefault();
    console.log("Prescription form submitted");

    const appointment_id = parseInt(document.getElementById("prapp").value, 10);
    const notes = document.getElementById("prnotes").value.trim();
    const medicines = document.getElementById("prmeds").value.trim();

    if (!appointment_id || !notes || !medicines) {
      alert("All fields are required for prescription!");
      return;
    }

    const data = { appointment_id, notes, medicines };
    console.log("Sending prescription data:", data);

    try {
      const response = await fetch(`${BASE_URL}/prescriptions/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      console.log("Prescription POST status:", response.status);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log("Prescription response:", result);
      alert(`✅ Prescription Added! ID: ${result.id}`);
      getPrescriptions();
    } catch (error) {
      console.error("Prescription error:", error);
      alert(`❌ Failed: ${error.message}`);
    }
  });
}

async function getPrescriptions() {
  try {
    const res = await fetch(`${BASE_URL}/prescriptions/`);
    console.log("GET /prescriptions status:", res.status);
    if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
    const data = await res.json();
    console.log("Prescriptions list:", data);
    document.getElementById("prescriptionsList").textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("prescriptionsList").textContent = `❌ ${error.message}`;
  }
}
