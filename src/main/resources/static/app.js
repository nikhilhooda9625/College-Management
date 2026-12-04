const API_BASE = '/api';

// Show/Hide sections
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.nav button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    if (sectionId === 'patients') loadPatients();
    if (sectionId === 'doctors') loadDoctors();
    if (sectionId === 'appointments') {
        loadPatients();
        loadDoctors();
        loadAppointments();
    }
}

// Show alert message
function showAlert(message, type = 'success') {
    const alert = document.getElementById('alert');
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';
    setTimeout(() => {
        alert.style.display = 'none';
    }, 3000);
}

// Patient functions
async function loadPatients() {
    try {
        const response = await fetch(`${API_BASE}/patients`);
        const patients = await response.json();
        const tbody = document.getElementById('patientsTable');
        tbody.innerHTML = patients.map(patient => `
            <tr>
                <td>${patient.id}</td>
                <td>${patient.name}</td>
                <td>${patient.phone}</td>
                <td>${patient.email}</td>
                <td>${patient.address || '-'}</td>
                <td>
                    <button onclick="deletePatient(${patient.id})" class="btn btn-danger">Delete</button>
                </td>
            </tr>
        `).join('');

        // Update appointment patient dropdown
        const patientSelect = document.getElementById('appointmentPatient');
        patientSelect.innerHTML = '<option value="">Select Patient</option>' +
            patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    } catch (error) {
        console.error('Error loading patients:', error);
    }
}

document.getElementById('patientForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const patient = {
        name: document.getElementById('patientName').value,
        phone: document.getElementById('patientPhone').value,
        email: document.getElementById('patientEmail').value,
        address: document.getElementById('patientAddress').value
    };

    try {
        const response = await fetch(`${API_BASE}/patients`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patient)
        });
        if (response.ok) {
            showAlert('Patient added successfully!');
            document.getElementById('patientForm').reset();
            loadPatients();
        } else {
            showAlert('Error adding patient', 'error');
        }
    } catch (error) {
        console.error('Error adding patient:', error);
        showAlert('Error adding patient', 'error');
    }
});

async function deletePatient(id) {
    if (confirm('Are you sure you want to delete this patient?')) {
        try {
            const response = await fetch(`${API_BASE}/patients/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                showAlert('Patient deleted successfully!');
                loadPatients();
            } else {
                showAlert('Error deleting patient', 'error');
            }
        } catch (error) {
            console.error('Error deleting patient:', error);
            showAlert('Error deleting patient', 'error');
        }
    }
}

// Doctor functions
async function loadDoctors() {
    try {
        const response = await fetch(`${API_BASE}/doctors`);
        const doctors = await response.json();
        const tbody = document.getElementById('doctorsTable');
        tbody.innerHTML = doctors.map(doctor => `
            <tr>
                <td>${doctor.id}</td>
                <td>${doctor.name}</td>
                <td>${doctor.specialization}</td>
                <td>${doctor.phone}</td>
                <td>${doctor.email || '-'}</td>
                <td>
                    <button onclick="deleteDoctor(${doctor.id})" class="btn btn-danger">Delete</button>
                </td>
            </tr>
        `).join('');

        // Update appointment doctor dropdown
        const doctorSelect = document.getElementById('appointmentDoctor');
        doctorSelect.innerHTML = '<option value="">Select Doctor</option>' +
            doctors.map(d => `<option value="${d.id}">${d.name} - ${d.specialization}</option>`).join('');
    } catch (error) {
        console.error('Error loading doctors:', error);
    }
}

document.getElementById('doctorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const doctor = {
        name: document.getElementById('doctorName').value,
        specialization: document.getElementById('doctorSpecialization').value,
        phone: document.getElementById('doctorPhone').value,
        email: document.getElementById('doctorEmail').value
    };

    try {
        const response = await fetch(`${API_BASE}/doctors`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(doctor)
        });
        if (response.ok) {
            showAlert('Doctor added successfully!');
            document.getElementById('doctorForm').reset();
            loadDoctors();
        } else {
            showAlert('Error adding doctor', 'error');
        }
    } catch (error) {
        console.error('Error adding doctor:', error);
        showAlert('Error adding doctor', 'error');
    }
});

async function deleteDoctor(id) {
    if (confirm('Are you sure you want to delete this doctor?')) {
        try {
            const response = await fetch(`${API_BASE}/doctors/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                showAlert('Doctor deleted successfully!');
                loadDoctors();
            } else {
                showAlert('Error deleting doctor', 'error');
            }
        } catch (error) {
            console.error('Error deleting doctor:', error);
            showAlert('Error deleting doctor', 'error');
        }
    }
}

// Appointment functions
async function loadAppointments() {
    try {
        const response = await fetch(`${API_BASE}/appointments`);
        const appointments = await response.json();
        renderAppointments(appointments);
    } catch (error) {
        console.error('Error loading appointments:', error);
    }
}

async function searchAppointments() {
    const doctorId = document.getElementById('searchDoctorId').value;
    const date = document.getElementById('searchDate').value;

    try {
        let url = `${API_BASE}/appointments`;
        if (doctorId && date) {
            url = `${API_BASE}/appointments/doctor/${doctorId}/date/${date}`;
        } else if (doctorId) {
            url = `${API_BASE}/appointments/doctor/${doctorId}`;
        } else if (date) {
            url = `${API_BASE}/appointments/date/${date}`;
        }

        const response = await fetch(url);
        const appointments = await response.json();
        renderAppointments(appointments);
    } catch (error) {
        console.error('Error searching appointments:', error);
    }
}

function renderAppointments(appointments) {
    const tbody = document.getElementById('appointmentsTable');
    tbody.innerHTML = appointments.map(appointment => `
        <tr>
            <td>${appointment.id}</td>
            <td>${appointment.patient ? appointment.patient.name : 'N/A'}</td>
            <td>${appointment.doctor ? appointment.doctor.name : 'N/A'}</td>
            <td>${appointment.appointmentDate}</td>
            <td>${appointment.appointmentTime}</td>
            <td><span class="status status-${appointment.status.toLowerCase()}">${appointment.status}</span></td>
            <td>${appointment.reason || '-'}</td>
            <td>
                ${appointment.status === 'SCHEDULED' ? `
                    <button onclick="updateAppointmentStatus(${appointment.id}, 'COMPLETED')" class="btn btn-success">Complete</button>
                    <button onclick="cancelAppointment(${appointment.id})" class="btn btn-danger">Cancel</button>
                ` : ''}
                <button onclick="deleteAppointment(${appointment.id})" class="btn btn-danger">Delete</button>
            </td>
        </tr>
    `).join('');
}

document.getElementById('appointmentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const appointment = {
        patient: { id: parseInt(document.getElementById('appointmentPatient').value) },
        doctor: { id: parseInt(document.getElementById('appointmentDoctor').value) },
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        reason: document.getElementById('appointmentReason').value
    };

    try {
        const response = await fetch(`${API_BASE}/appointments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(appointment)
        });
        if (response.ok) {
            showAlert('Appointment booked successfully!');
            document.getElementById('appointmentForm').reset();
            loadAppointments();
        } else {
            showAlert('Error booking appointment', 'error');
        }
    } catch (error) {
        console.error('Error booking appointment:', error);
        showAlert('Error booking appointment', 'error');
    }
});

async function updateAppointmentStatus(id, status) {
    try {
        const response = await fetch(`${API_BASE}/appointments/${id}/status?status=${status}`, {
            method: 'PUT'
        });
        if (response.ok) {
            showAlert('Appointment status updated!');
            loadAppointments();
        } else {
            showAlert('Error updating appointment', 'error');
        }
    } catch (error) {
        console.error('Error updating appointment:', error);
        showAlert('Error updating appointment', 'error');
    }
}

async function cancelAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        try {
            const response = await fetch(`${API_BASE}/appointments/${id}/cancel`, {
                method: 'PUT'
            });
            if (response.ok) {
                showAlert('Appointment cancelled successfully!');
                loadAppointments();
            } else {
                showAlert('Error cancelling appointment', 'error');
            }
        } catch (error) {
            console.error('Error cancelling appointment:', error);
            showAlert('Error cancelling appointment', 'error');
        }
    }
}

async function deleteAppointment(id) {
    if (confirm('Are you sure you want to delete this appointment?')) {
        try {
            const response = await fetch(`${API_BASE}/appointments/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                showAlert('Appointment deleted successfully!');
                loadAppointments();
            } else {
                showAlert('Error deleting appointment', 'error');
            }
        } catch (error) {
            console.error('Error deleting appointment:', error);
            showAlert('Error deleting appointment', 'error');
        }
    }
}

// Load initial data
loadPatients();
loadDoctors();
