# Hospital Patient Appointment System

A full-stack web application for managing hospital patient appointments with doctors using Spring Boot, JPA, and H2 database.

## Features

- **Patient Management**: Add, view, and delete patients
- **Doctor Management**: Add, view, and delete doctors with specializations
- **Appointment Booking**: Book appointments for patients with doctors
- **Appointment Search**: Search appointments by doctor ID or date
- **Status Management**: Update appointment status (SCHEDULED, COMPLETED, CANCELLED)
- **User-friendly Interface**: Modern web interface with responsive design

## Technology Stack

- **Backend**: Spring Boot 3.2.0
- **Database**: H2 (in-memory database)
- **ORM**: Spring Data JPA
- **Frontend**: HTML, CSS, JavaScript
- **Build Tool**: Maven

## Project Structure

```
src/
├── main/
│   ├── java/com/hospital/appointment/
│   │   ├── entity/          # JPA Entities (Patient, Doctor, Appointment)
│   │   ├── repository/      # JPA Repositories
│   │   ├── service/         # Business Logic Layer
│   │   ├── controller/      # REST Controllers
│   │   ├── config/          # Configuration and Data Loader
│   │   └── HospitalAppointmentApplication.java
│   └── resources/
│       ├── templates/       # Thymeleaf templates (index.html)
│       ├── static/          # Static assets (app.js)
│       └── application.properties
└── pom.xml
```

## Requirements

- Java 17 or higher
- Maven 3.6 or higher

## Running the Application

1. Navigate to the project directory:
   ```bash
   cd "C:\Users\Admin\Desktop\Project\College Management"
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

4. Open your browser and access:
   ```
   http://localhost:8080
   ```

## API Endpoints

### Patients
- `POST /api/patients` - Create a new patient
- `GET /api/patients` - Get all patients
- `GET /api/patients/{id}` - Get patient by ID
- `PUT /api/patients/{id}` - Update patient
- `DELETE /api/patients/{id}` - Delete patient

### Doctors
- `POST /api/doctors` - Create a new doctor
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor by ID
- `GET /api/doctors/specialization/{specialization}` - Get doctors by specialization
- `PUT /api/doctors/{id}` - Update doctor
- `DELETE /api/doctors/{id}` - Delete doctor

### Appointments
- `POST /api/appointments` - Book a new appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/{id}` - Get appointment by ID
- `GET /api/appointments/doctor/{doctorId}` - Get appointments by doctor
- `GET /api/appointments/date/{date}` - Get appointments by date
- `GET /api/appointments/doctor/{doctorId}/date/{date}` - Get appointments by doctor and date
- `GET /api/appointments/patient/{patientId}` - Get appointments by patient
- `PUT /api/appointments/{id}/status?status={status}` - Update appointment status
- `PUT /api/appointments/{id}/cancel` - Cancel appointment
- `DELETE /api/appointments/{id}` - Delete appointment

## Database Console

Access the H2 database console at:
```
http://localhost:8080/h2-console
```

Connection details:
- JDBC URL: `jdbc:h2:mem:hospitaldb`
- Username: `sa`
- Password: (leave empty)

## Sample Data

The application automatically loads sample data on startup:
- 3 sample patients
- 4 sample doctors with different specializations

## Usage

1. **Add Patients**: Go to the Patients tab and fill in patient details
2. **Add Doctors**: Go to the Doctors tab and add doctors with their specializations
3. **Book Appointments**: Go to the Appointments tab, select a patient and doctor, choose date/time, and book
4. **Search Appointments**: Use the search box to filter appointments by doctor ID or date
5. **Manage Status**: Update appointment status to COMPLETED or CANCELLED as needed

## Notes

- The H2 database is in-memory, so data will be lost when the application stops
- For production use, configure a persistent database (MySQL, PostgreSQL, etc.)
- All dates must be in the future for appointment booking
