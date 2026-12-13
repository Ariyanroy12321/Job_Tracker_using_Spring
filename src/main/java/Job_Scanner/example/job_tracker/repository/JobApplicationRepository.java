package Job_Scanner.example.job_tracker.repository;

import Job_Scanner.example.job_tracker.entity.JobApplicationEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplicationEntity,Long> {


    List<JobApplicationEntity> id(Long id);
}
