# Sample Enterprise Application

A multi-module sample project demonstrating three popular Java/JavaScript enterprise frameworks:

- **Spring Boot** — Modern REST API with JPA, H2, and validation
- **Struts 2** — Classic MVC web application with Actions, JSPs, and interceptors
- **ExtJS** — Rich JavaScript frontend with MVC architecture

All three modules use a common **Employee Management** domain to make it easy to compare patterns across frameworks.

---

## Project Structure

```
sample-enterprise-app/
├── pom.xml                          # Maven parent POM
├── README.md
│
├── spring-sample/                   # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/sample/spring/
│       ├── SpringSampleApplication.java
│       ├── config/
│       │   ├── WebConfig.java       # CORS configuration
│       │   └── DataInitializer.java # Seed data on startup
│       ├── controller/
│       │   ├── EmployeeController.java
│       │   └── DepartmentController.java
│       ├── model/
│       │   ├── Employee.java        # JPA entity with validations
│       │   └── Department.java
│       ├── repository/
│       │   ├── EmployeeRepository.java  # Spring Data JPA
│       │   └── DepartmentRepository.java
│       └── service/
│           ├── EmployeeService.java       # Interface
│           ├── EmployeeServiceImpl.java   # Implementation
│           └── DepartmentService.java
│
├── struts-sample/                   # Struts 2 Web Application
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/sample/struts/
│       │   ├── action/
│       │   │   ├── EmployeeAction.java  # CRUD actions
│       │   │   └── LoginAction.java     # Auth action
│       │   ├── form/
│       │   ├── interceptor/
│       │   │   └── AuthInterceptor.java # Custom interceptor
│       │   └── model/
│       │       └── Employee.java
│       ├── resources/
│       │   ├── struts.xml               # Action mappings
│       │   └── log4j2.xml
│       └── webapp/
│           ├── WEB-INF/web.xml
│           ├── index.jsp
│           ├── css/style.css
│           └── jsp/
│               ├── login.jsp
│               ├── employee-list.jsp
│               ├── employee-form.jsp
│               ├── employee-view.jsp
│               └── error.jsp
│
└── extjs-sample/                    # ExtJS Frontend (MVC)
    ├── index.html
    ├── app.js                       # Application entry point
    ├── app/
    │   ├── model/
    │   │   ├── Employee.js          # Data model with validations
    │   │   └── Department.js
    │   ├── store/
    │   │   ├── EmployeeStore.js     # Data store with REST proxy
    │   │   └── DepartmentStore.js
    │   ├── view/
    │   │   ├── employee/
    │   │   │   ├── EmployeeGrid.js  # Grid panel with toolbar
    │   │   │   ├── EmployeeForm.js  # Modal form window
    │   │   │   └── EmployeePanel.js # Container with detail view
    │   │   └── main/
    │   │       └── MainView.js      # Viewport layout
    │   └── controller/
    │       └── EmployeeController.js # Event handling & CRUD
    └── resources/
        └── css/
            └── app.css
```

---

## Prerequisites

- **Java 17+** (JDK)
- **Maven 3.8+**
- A web browser for the ExtJS frontend

---

## Running Each Module

### 1. Spring Boot Sample

```bash
cd spring-sample
mvn spring-boot:run
```

The application starts on **http://localhost:8080**.

**Available REST endpoints:**

| Method | URL                              | Description            |
|--------|----------------------------------|------------------------|
| GET    | `/api/employees`                 | List all employees     |
| GET    | `/api/employees/{id}`            | Get employee by ID     |
| POST   | `/api/employees`                 | Create new employee    |
| PUT    | `/api/employees/{id}`            | Update employee        |
| DELETE | `/api/employees/{id}`            | Delete employee        |
| GET    | `/api/employees/department/{dept}` | Filter by department |
| GET    | `/api/employees/search?keyword=` | Search by name         |
| GET    | `/api/departments`               | List all departments   |
| GET    | `/h2-console`                    | H2 Database Console    |

The app is pre-loaded with sample data via `DataInitializer`.

### 2. Struts 2 Sample

```bash
cd struts-sample
mvn jetty:run
```

The application starts on **http://localhost:8081/struts-sample**.

**Key URLs:**

| URL                                      | Description         |
|------------------------------------------|---------------------|
| `/struts-sample/`                        | Home page           |
| `/struts-sample/showLogin`               | Login form          |
| `/struts-sample/listEmployees`           | Employee list       |
| `/struts-sample/newEmployee`             | Add employee form   |

**Default credentials:** `admin` / `admin123`

### 3. ExtJS Frontend

Open `extjs-sample/index.html` directly in a browser, or serve it via any HTTP server:

```bash
cd extjs-sample
python3 -m http.server 3000
```

Then open **http://localhost:3000** in your browser.

> **Note:** The ExtJS frontend is configured to call `/api/employees` and `/api/departments`. For full functionality, run the Spring Boot backend simultaneously and configure a reverse proxy or update the proxy URLs in the store files.

---

## Key Patterns Demonstrated

### Spring Boot
- **Dependency Injection** via constructor injection
- **JPA Entities** with Jakarta validation annotations
- **Spring Data JPA** repositories with custom queries
- **Service Layer** pattern with interface and implementation
- **REST Controllers** with proper HTTP status codes
- **CORS Configuration** for cross-origin requests
- **H2 In-Memory Database** with console access

### Struts 2
- **Action Classes** extending `ActionSupport`
- **XML-based configuration** (`struts.xml`) with action mappings
- **Custom Interceptors** for authentication
- **Form validation** in action classes
- **JSP views** with Struts tag library (`<s:...>`)
- **Session management** via `SessionAware` interface
- **PRG Pattern** (Post/Redirect/Get) for form submissions

### ExtJS
- **MVC Architecture** with separate Model, View, Controller
- **Data Models** with field definitions and validations
- **Stores** with REST proxy for server communication
- **Grid Panel** with sorting, filtering, pagination
- **Form Window** with field validation and data binding
- **Controller** with centralized event handling
- **Action Columns** for inline row operations
- **XTemplate** for detail panel rendering

---

## Building the Entire Project

From the project root:

```bash
mvn clean install
```

This builds both the `spring-sample` (JAR) and `struts-sample` (WAR) modules.

---

## License

This is a sample project for educational purposes.
