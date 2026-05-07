<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Employee List - Struts 2 Sample</title>
    <link rel="stylesheet" href="css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>Employee List</h1>

        <s:if test="hasActionMessages()">
            <div class="success-messages">
                <s:actionmessage/>
            </div>
        </s:if>

        <div class="actions">
            <a href="<s:url action='newEmployee'/>" class="btn btn-primary">Add New Employee</a>
            <a href="<s:url action='logout'/>" class="btn btn-secondary">Logout</a>
        </div>

        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Title</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <s:iterator value="employeeList" var="emp">
                    <tr>
                        <td><s:property value="#emp.id"/></td>
                        <td><s:property value="#emp.firstName"/></td>
                        <td><s:property value="#emp.lastName"/></td>
                        <td><s:property value="#emp.email"/></td>
                        <td><s:property value="#emp.department"/></td>
                        <td><s:property value="#emp.title"/></td>
                        <td>
                            <a href="<s:url action='viewEmployee'><s:param name='employeeId' value='#emp.id'/></s:url>">View</a> |
                            <a href="<s:url action='editEmployee'><s:param name='employeeId' value='#emp.id'/></s:url>">Edit</a> |
                            <a href="<s:url action='deleteEmployee'><s:param name='employeeId' value='#emp.id'/></s:url>"
                               onclick="return confirm('Are you sure you want to delete this employee?')">Delete</a>
                        </td>
                    </tr>
                </s:iterator>
            </tbody>
        </table>

        <s:if test="employeeList == null || employeeList.isEmpty()">
            <p class="no-data">No employees found.</p>
        </s:if>
    </div>
</body>
</html>
