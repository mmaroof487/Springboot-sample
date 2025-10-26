import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

@Service
public class EmployeeService {
    private final DatabaseRepository repository;

    @Autowired
    public EmployeeService(@Qualifier("mysqlRepo") DatabaseRepository repository) {
        this.repository = repository;
    }

    public void addEmployee(Employee employee) {
        repository.saveEmployee(employee);
    }
}
