import org.springframework.stereotype.Repository;

@Repository("postgresRepo")
public class PostgresRepository implements DatabaseRepository {
    @Override
    public void saveEmployee(Employee employee) {
        System.out.println("Saving employee in PostgreSQL DB");
    }
    @Override
    public List<Employee> getAllEmployees() {
        return new ArrayList<>();
    }
}
