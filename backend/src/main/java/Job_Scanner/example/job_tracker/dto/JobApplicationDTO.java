package Job_Scanner.example.job_tracker.dto;

import Job_Scanner.example.job_tracker.ApplicationStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class JobApplicationDTO {

    private Long id;
    private String companyName;
    private String jobTitle;
    private String location;
    private BigDecimal salary;
    private LocalDate applicationDate;
    private ApplicationStatus status;
    private String jobDescription;
    private LocalDateTime postTime;

}
