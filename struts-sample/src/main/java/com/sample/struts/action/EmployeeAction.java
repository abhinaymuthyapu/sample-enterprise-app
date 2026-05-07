package com.sample.struts.action;

import com.opensymphony.xwork2.ActionContext;
import com.opensymphony.xwork2.ActionSupport;
import com.sample.struts.model.Employee;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

public class EmployeeAction extends ActionSupport {

    private static final long serialVersionUID = 1L;

    private static final ConcurrentHashMap<Long, Employee> employeeStore = new ConcurrentHashMap<>();
    private static final AtomicLong idCounter = new AtomicLong(1);

    static {
        Employee e1 = new Employee(idCounter.getAndIncrement(), "John", "Doe", "john.doe@example.com", "Engineering", "Senior Developer");
        Employee e2 = new Employee(idCounter.getAndIncrement(), "Jane", "Smith", "jane.smith@example.com", "Marketing", "Marketing Manager");
        Employee e3 = new Employee(idCounter.getAndIncrement(), "Bob", "Johnson", "bob.johnson@example.com", "HR", "HR Manager");
        employeeStore.put(e1.getId(), e1);
        employeeStore.put(e2.getId(), e2);
        employeeStore.put(e3.getId(), e3);
    }

    private Employee employee;
    private List<Employee> employeeList;
    private Long employeeId;

    public String list() {
        employeeList = new ArrayList<>(employeeStore.values());
        return SUCCESS;
    }

    public String view() {
        if (employeeId != null) {
            employee = employeeStore.get(employeeId);
            if (employee == null) {
                addActionError("Employee not found with ID: " + employeeId);
                return ERROR;
            }
        }
        return SUCCESS;
    }

    public String save() {
        if (employee != null) {
            if (employee.getId() == null || employee.getId() == 0) {
                employee.setId(idCounter.getAndIncrement());
            }
            employeeStore.put(employee.getId(), employee);
            addActionMessage("Employee saved successfully!");
        }
        return SUCCESS;
    }

    public String edit() {
        if (employeeId != null) {
            employee = employeeStore.get(employeeId);
            if (employee == null) {
                addActionError("Employee not found with ID: " + employeeId);
                return ERROR;
            }
        }
        return SUCCESS;
    }

    public String delete() {
        if (employeeId != null) {
            Employee removed = employeeStore.remove(employeeId);
            if (removed != null) {
                addActionMessage("Employee deleted successfully!");
            } else {
                addActionError("Employee not found with ID: " + employeeId);
                return ERROR;
            }
        }
        employeeList = new ArrayList<>(employeeStore.values());
        return SUCCESS;
    }

    @Override
    public void validate() {
        if (employee != null && "saveEmployee".equals(ActionContext.getContext().getActionName())) {
            if (employee.getFirstName() == null || employee.getFirstName().trim().isEmpty()) {
                addFieldError("employee.firstName", "First name is required");
            }
            if (employee.getLastName() == null || employee.getLastName().trim().isEmpty()) {
                addFieldError("employee.lastName", "Last name is required");
            }
            if (employee.getEmail() == null || employee.getEmail().trim().isEmpty()) {
                addFieldError("employee.email", "Email is required");
            }
        }
    }

    public Employee getEmployee() {
        return employee;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    public List<Employee> getEmployeeList() {
        return employeeList;
    }

    public void setEmployeeList(List<Employee> employeeList) {
        this.employeeList = employeeList;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }
}
