public interface DatabaseRepository {
    void saveEmployee(Employee employee);
    List<Employee> getAllEmployees();
}
