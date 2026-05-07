<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="s" uri="/struts-tags" %>
<!DOCTYPE html>
<html>
<head>
    <title>Login - Struts 2 Sample</title>
    <link rel="stylesheet" href="../css/style.css"/>
</head>
<body>
    <div class="container">
        <h1>Login</h1>

        <s:if test="hasActionErrors()">
            <div class="error-messages">
                <s:actionerror/>
            </div>
        </s:if>

        <s:if test="hasActionMessages()">
            <div class="success-messages">
                <s:actionmessage/>
            </div>
        </s:if>

        <s:form action="login" method="POST" cssClass="form">
            <div class="form-group">
                <label for="username">Username:</label>
                <s:textfield name="username" id="username" cssClass="form-control"/>
                <s:fielderror fieldName="username"/>
            </div>
            <div class="form-group">
                <label for="password">Password:</label>
                <s:password name="password" id="password" cssClass="form-control"/>
                <s:fielderror fieldName="password"/>
            </div>
            <div class="form-group">
                <s:submit value="Login" cssClass="btn btn-primary"/>
            </div>
        </s:form>

        <p class="hint">Default credentials: admin / admin123</p>
    </div>
</body>
</html>
