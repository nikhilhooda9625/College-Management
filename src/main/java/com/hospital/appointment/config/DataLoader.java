package com.hospital.appointment.config;

import com.hospital.appointment.entity.Doctor;
import com.hospital.appointment.entity.Patient;
import com.hospital.appointment.repository.DoctorRepository;
import com.hospital.appointment.repository.PatientRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public DataLoader(PatientRepository patientRepository, DoctorRepository doctorRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Load sample patients
        if (patientRepository.count() == 0) {
            patientRepository.save(new Patient("John Smith", "+1234567890", "john.smith@email.com", "123 Main St, City"));
            patientRepository.save(new Patient("Jane Doe", "+0987654321", "jane.doe@email.com", "456 Oak Ave, Town"));
            patientRepository.save(new Patient("Bob Johnson", "+5555555555", "bob.johnson@email.com", "789 Pine Rd, Village"));
        }

        // Load sample doctors
        if (doctorRepository.count() == 0) {
            doctorRepository.save(new Doctor("Dr. Sarah Wilson", "Cardiology", "+1111111111", "sarah.wilson@hospital.com"));
            doctorRepository.save(new Doctor("Dr. Michael Brown", "Neurology", "+2222222222", "michael.brown@hospital.com"));
            doctorRepository.save(new Doctor("Dr. Emily Davis", "Pediatrics", "+3333333333", "emily.davis@hospital.com"));
            doctorRepository.save(new Doctor("Dr. James Anderson", "Orthopedics", "+4444444444", "james.anderson@hospital.com"));
        }
    }
}
