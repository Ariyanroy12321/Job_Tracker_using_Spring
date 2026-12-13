package Job_Scanner.example.job_tracker.entity;

import Job_Scanner.example.job_tracker.ApplicationStatus;
import jakarta.persistence.*;
import lombok.*;


import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class JobApplicationEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String companyName;
    @Column(nullable = false)
    private String jobTitle;
    private String location;
    private BigDecimal salary;
    private LocalDate applicationDate;
    @Enumerated(EnumType.STRING)
    private ApplicationStatus status;
    @Column(columnDefinition = "TEXT")
    private String jobDescription;
    @Column(nullable = false)
    private LocalDateTime postTime;

}
