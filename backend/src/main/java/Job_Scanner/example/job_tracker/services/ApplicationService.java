package Job_Scanner.example.job_tracker.services;

import Job_Scanner.example.job_tracker.dto.ApplicationRequestDTO;
import Job_Scanner.example.job_tracker.dto.JobApplicationDTO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public interface ApplicationService {

    List<JobApplicationDTO> getAllApplication();

    JobApplicationDTO postApplication(ApplicationRequestDTO applicationRequestDTO);

    JobApplicationDTO getApplicationById(Long id);

    void updateData(Map<String, Object> data,Long id);
}
