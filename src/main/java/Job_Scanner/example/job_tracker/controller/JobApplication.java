package Job_Scanner.example.job_tracker.controller;

import Job_Scanner.example.job_tracker.dto.ApplicationRequestDTO;
import Job_Scanner.example.job_tracker.dto.JobApplicationDTO;
import Job_Scanner.example.job_tracker.services.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@RequiredArgsConstructor
public class JobApplication {

    private final ApplicationService applicationService;

    @GetMapping
    public ResponseEntity<List<JobApplicationDTO>> getAllApplication()
    {
        return ResponseEntity.status(HttpStatus.OK).body(applicationService.getAllApplication());
    }

    @PostMapping
    public ResponseEntity<JobApplicationDTO> postApplication(@RequestBody ApplicationRequestDTO applicationRequestDTO)
    {

        return ResponseEntity.status(HttpStatus.CREATED).body(applicationService.postApplication(applicationRequestDTO));
    }

}
