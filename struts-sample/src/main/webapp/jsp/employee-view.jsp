<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Employee Details - Struts 2 Sample</title>
    <link rel="stylesheet" href="css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>Employee Details</h1>

        <div class="detail-card">
            <div class="detail-row">
                <span class="label">ID:</span>
                <span class="value"><s:property value="employee.id"/></span>
            </div>
            <div class="detail-row">
                <span class="label">First Name:</span>
                <span class="value"><s:property value="employee.firstName"/></span>
            </div>
            <div class="detail-row">
                <span class="label">Last Name:</span>
                <span class="value"><s:property value="employee.lastName"/></span>
            </div>
            <div class="detail-row">
                <span class="label">Email:</span>
                <span class="value"><s:property value="employee.email"/></span>
            </div>
            <div class="detail-row">
                <span class="label">Department:</span>
                <span class="value"><s:property value="employee.department"/></span>
            </div>
            <div class="detail-row">
                <span class="label">Title:</span>
                <span class="value"><s:property value="employee.title"/></span>
            </div>
        </div>

        <div class="actions">
            <a href="<s:url action='editEmployee'><s:param name='employeeId' value='employee.id'/></s:url>" class="btn btn-primary">Edit</a>
            <a href="<s:url action='listEmployees'/>" class="btn btn-secondary">Back to List</a>
        </div>
    </div>
</body>
</html>
