<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Error - Struts 2 Sample</title>
    <link rel="stylesheet" href="css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>Error</h1>

        <div class="error-messages">
            <s:actionerror/>
        </div>

        <div class="actions">
            <a href="<s:url action='listEmployees'/>" class="btn btn-secondary">Back to Employee List</a>
        </div>
    </div>
</body>
</html>
