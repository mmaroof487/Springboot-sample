import org.springframework.stereotype.Repository;

@Repository("mysqlRepo")
public class MySQLRepository implements DatabaseRepository {
    @Override
    public void saveEmployee(Employee employee) {
        System.out.println("Saving employee in MySQL DB");
    }
    @Override
    public List<Employee> getAllEmployees() {
        return new ArrayList<>();
    }
}
