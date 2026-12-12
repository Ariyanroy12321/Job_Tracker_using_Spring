package Job_Scanner.example.job_tracker.dto;

import Job_Scanner.example.job_tracker.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ApplicationRequestDTO {

    private String companyName;
    private String jobTitle;
    private String location;
    private BigDecimal salary;
    private String jobDescription;

}
