package Job_Scanner.example.job_tracker.services.implementation;

import Job_Scanner.example.job_tracker.ApplicationStatus;
import Job_Scanner.example.job_tracker.dto.ApplicationRequestDTO;
import Job_Scanner.example.job_tracker.dto.JobApplicationDTO;
import Job_Scanner.example.job_tracker.entity.JobApplicationEntity;
import Job_Scanner.example.job_tracker.repository.JobApplicationRepository;
import Job_Scanner.example.job_tracker.services.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RequiredArgsConstructor
@Service
public class ApplicationServiceImp implements ApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<JobApplicationDTO> getAllApplication() {
        List<JobApplicationEntity> job= jobApplicationRepository.findAll(
                Sort.by(Sort.Direction.DESC,"postTime")
        );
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
        job.setPostTime(LocalDateTime.now());
        job= jobApplicationRepository.save(job);


        return modelMapper.map(job,JobApplicationDTO.class);

    }

    @Override
    public JobApplicationDTO getApplicationById(Long id) {
        JobApplicationEntity job = jobApplicationRepository.findById(id).orElseThrow(()-> new IllegalArgumentException("Id not found "+id));
        return modelMapper.map(job, JobApplicationDTO.class);
    }

    @Override
    public void updateData(Map<String, Object> data, Long id) {
        JobApplicationEntity job= jobApplicationRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Id not found "+id));
        data.forEach((key,value) ->{
                switch (key) {
                    case "companyName":
                        job.setCompanyName((String) value);
                        break;

                    case "jobTitle":
                        job.setJobTitle((String) value);
                        break;

                    case "location":
                        job.setLocation((String) value);
                        break;

                    case "salary":
                        job.setSalary(new BigDecimal(value.toString()));
                        break;

                    case "applicationDate":
                        job.setApplicationDate(LocalDate.parse(value.toString()));
                        break;

                    case "status":
                        job.setStatus(ApplicationStatus.valueOf(value.toString()));
                        break;

                    case "jobDescription":
                        job.setJobDescription((String) value);
                        break;

                    default:
                        throw new IllegalArgumentException("Invalid field: " + key);
                }
        });
        jobApplicationRepository.save(job);
    }


}
