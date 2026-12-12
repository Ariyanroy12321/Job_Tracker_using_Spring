package Job_Scanner.example.job_tracker.services.implementation;

import Job_Scanner.example.job_tracker.ApplicationStatus;
import Job_Scanner.example.job_tracker.dto.ApplicationRequestDTO;
import Job_Scanner.example.job_tracker.dto.JobApplicationDTO;
import Job_Scanner.example.job_tracker.entity.JobApplicationEntity;
import Job_Scanner.example.job_tracker.repository.JobApplicationRepository;
import Job_Scanner.example.job_tracker.services.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@Service
public class ApplicationServiceImp implements ApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<JobApplicationDTO> getAllApplication() {
        List<JobApplicationEntity> job= jobApplicationRepository.findAll();
        return job.stream()
                .map(jobEn -> modelMapper
                        .map(jobEn, JobApplicationDTO.class))
                .toList();
    }

    @Override
    public JobApplicationDTO postApplication(ApplicationRequestDTO applicationRequestDTO) {
        JobApplicationEntity job=modelMapper.map(applicationRequestDTO, JobApplicationEntity.class);
        job.setStatus(ApplicationStatus.APPLIED);
        job.setApplicationDate(LocalDate.now());
        job= jobApplicationRepository.save(job);

        return modelMapper.map(job,JobApplicationDTO.class);

    }


}
