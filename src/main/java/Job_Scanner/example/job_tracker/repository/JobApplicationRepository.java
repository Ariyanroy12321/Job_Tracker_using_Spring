package Job_Scanner.example.job_tracker.repository;

import Job_Scanner.example.job_tracker.entity.JobApplicationEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepository extends JpaRepository<JobApplicationEntity,Long> {

}
