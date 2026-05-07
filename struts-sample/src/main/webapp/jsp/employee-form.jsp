<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Employee Form - Struts 2 Sample</title>
    <link rel="stylesheet" href="css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>
            <s:if test="employee != null && employee.id != null">
                Edit Employee
            </s:if>
            <s:else>
                Add New Employee
            </s:else>
        </h1>

        <s:if test="hasActionErrors()">
            <div class="error-messages">
                <s:actionerror/>
            </div>
        </s:if>

        <s:form action="saveEmployee" method="POST" cssClass="form">
            <s:hidden name="employee.id"/>

            <div class="form-group">
                <label for="firstName">First Name:</label>
                <s:textfield name="employee.firstName" id="firstName" cssClass="form-control"/>
                <s:fielderror fieldName="employee.firstName"/>
            </div>

            <div class="form-group">
                <label for="lastName">Last Name:</label>
                <s:textfield name="employee.lastName" id="lastName" cssClass="form-control"/>
                <s:fielderror fieldName="employee.lastName"/>
            </div>

            <div class="form-group">
                <label for="email">Email:</label>
                <s:textfield name="employee.email" id="email" cssClass="form-control"/>
                <s:fielderror fieldName="employee.email"/>
            </div>

            <div class="form-group">
                <label for="department">Department:</label>
                <s:textfield name="employee.department" id="department" cssClass="form-control"/>
            </div>

            <div class="form-group">
                <label for="title">Title:</label>
                <s:textfield name="employee.title" id="title" cssClass="form-control"/>
            </div>

            <div class="form-group">
                <s:submit value="Save" cssClass="btn btn-primary"/>
                <a href="<s:url action='listEmployees'/>" class="btn btn-secondary">Cancel</a>
            </div>
        </s:form>
    </div>
</body>
</html>
