import javax.validation.constraints.NotBlank;

public class Student {
    @NotBlank(message = "Name is required")
    private String name;
    @NotBlank(message = "Department is required")
    private String department;
    // getters and setters
}
