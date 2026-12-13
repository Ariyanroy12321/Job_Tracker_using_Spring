package Job_Scanner.example.job_tracker.controller;

import Job_Scanner.example.job_tracker.dto.ApplicationRequestDTO;
import Job_Scanner.example.job_tracker.dto.JobApplicationDTO;
import Job_Scanner.example.job_tracker.services.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/applications")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplication {

    private final ApplicationService applicationService;

    @GetMapping
    public ResponseEntity<List<JobApplicationDTO>> getAllApplication()
    {
        return ResponseEntity.status(HttpStatus.OK).body(applicationService.getAllApplication());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobApplicationDTO> getApplicationById(@PathVariable Long id)
    {
        return ResponseEntity.status(HttpStatus.OK).body(applicationService.getApplicationById(id));
    }

    @PostMapping
    public ResponseEntity<JobApplicationDTO> postApplication(@RequestBody ApplicationRequestDTO applicationRequestDTO)
    {

        return ResponseEntity.status(HttpStatus.CREATED).body(applicationService.postApplication(applicationRequestDTO));
    }

    @PatchMapping("/status/{id}")
    public ResponseEntity<Void> updateData(@PathVariable Long id, @RequestBody Map<String,Object> data)
    {
        applicationService.updateData(data,id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

}
