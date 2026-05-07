<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Struts 2 Sample Application</title>
    <link rel="stylesheet" href="css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>Struts 2 Sample Application</h1>
        <p>Welcome to the Struts 2 Employee Management System.</p>
        <div class="nav-links">
            <a href="<s:url action='showLogin'/>">Login</a> |
            <a href="<s:url action='listEmployees'/>">View Employees</a>
        </div>
    </div>
</body>
</html>
