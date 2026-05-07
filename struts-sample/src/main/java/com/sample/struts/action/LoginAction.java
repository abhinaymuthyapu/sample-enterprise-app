package com.sample.struts.action;

import com.opensymphony.xwork2.ActionContext;
import com.opensymphony.xwork2.ActionSupport;

import java.util.Map;

public class LoginAction extends ActionSupport {

    private static final long serialVersionUID = 1L;

    private String username;
    private String password;

    public String showLogin() {
        return SUCCESS;
    }

    public String login() {
        if ("admin".equals(username) && "admin123".equals(password)) {
            Map<String, Object> session = ActionContext.getContext().getSession();
            session.put("loggedInUser", username);
            addActionMessage("Welcome, " + username + "!");
            return SUCCESS;
        } else {
            addActionError("Invalid username or password");
            return INPUT;
        }
    }

    public String logout() {
        Map<String, Object> session = ActionContext.getContext().getSession();
        if (session != null) {
            session.clear();
        }
        addActionMessage("You have been logged out successfully.");
        return SUCCESS;
    }

    @Override
    public void validate() {
        if ("login".equals(ActionContext.getContext().getActionName())) {
            if (username == null || username.trim().isEmpty()) {
                addFieldError("username", "Username is required");
            }
            if (password == null || password.trim().isEmpty()) {
                addFieldError("password", "Password is required");
            }
        }
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

}
