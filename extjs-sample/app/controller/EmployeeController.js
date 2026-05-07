/**
 * Employee Controller
 *
 * Handles all user interactions for the Employee module.
 * Manages CRUD operations, grid selection events, and form submissions.
 */
Ext.define('EmployeeApp.controller.EmployeeController', {
    extend: 'Ext.app.Controller',

    stores: ['EmployeeStore', 'DepartmentStore'],
    models: ['Employee', 'Department'],
    views: [
        'employee.EmployeeGrid',
        'employee.EmployeeForm',
        'employee.EmployeePanel'
    ],

    init: function () {
        this.control({
            'employee-grid': {
                itemclick: this.onGridItemClick,
                itemdblclick: this.onGridItemDblClick
            },
            'employee-grid button[action=addEmployee]': {
                click: this.onAddEmployee
            },
            'employee-grid button[action=refreshList]': {
                click: this.onRefreshList
            },
            'employee-form button[action=saveEmployee]': {
                click: this.onSaveEmployee
            },
            'employee-panel': {
                editEmployee: this.onEditEmployee,
                deleteEmployee: this.onDeleteEmployee
            }
        });
    },

    onGridItemClick: function (grid, record) {
        var detailPanel = grid.up('employee-panel').down('panel[region=south]');
        detailPanel.expand();
        detailPanel.update(record.data);
    },

    onGridItemDblClick: function (grid, record) {
        this.showEmployeeForm(record);
    },

    onAddEmployee: function () {
        this.showEmployeeForm(null);
    },

    onEditEmployee: function (record) {
        this.showEmployeeForm(record);
    },

    onDeleteEmployee: function (record) {
        var store = this.getEmployeeStoreStore();

        Ext.MessageBox.confirm(
            'Confirm Delete',
            'Are you sure you want to delete ' + record.get('firstName') + ' ' + record.get('lastName') + '?',
            function (btn) {
                if (btn === 'yes') {
                    store.remove(record);
                    store.sync({
                        success: function () {
                            Ext.Msg.alert('Success', 'Employee deleted successfully.');
                        },
                        failure: function () {
                            store.rejectChanges();
                            Ext.Msg.alert('Error', 'Failed to delete employee.');
                        }
                    });
                }
            }
        );
    },

    onRefreshList: function () {
        this.getEmployeeStoreStore().reload();
    },

    onSaveEmployee: function (button) {
        var win = button.up('window');
        var form = win.down('form');
        var values = form.getValues();
        var store = this.getEmployeeStoreStore();

        if (!form.isValid()) {
            Ext.Msg.alert('Validation Error', 'Please fill in all required fields correctly.');
            return;
        }

        var record;
        if (values.id) {
            record = store.getById(parseInt(values.id, 10));
            if (record) {
                record.set(values);
            }
        } else {
            record = Ext.create('EmployeeApp.model.Employee', values);
            store.add(record);
        }

        store.sync({
            success: function () {
                win.close();
                Ext.Msg.alert('Success', 'Employee saved successfully.');
            },
            failure: function () {
                store.rejectChanges();
                Ext.Msg.alert('Error', 'Failed to save employee. Please try again.');
            }
        });
    },

    showEmployeeForm: function (record) {
        var win = Ext.create('EmployeeApp.view.employee.EmployeeForm');

        if (record) {
            win.setTitle('Edit Employee');
            win.down('form').loadRecord(record);
        } else {
            win.setTitle('Add New Employee');
        }

        win.show();
    }
});
