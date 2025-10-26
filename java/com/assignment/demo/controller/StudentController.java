import javax.validation.Valid;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ModelAttribute;

@PostMapping("/students")
public String addStudent(@Valid @ModelAttribute("student") Student student,
                         BindingResult result, Model model) {
    if(result.hasErrors()) {
        return "students"; // show form again
    }
    students.add(student);
    return "redirect:/students";
}
