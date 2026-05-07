/**
 * Employee Store
 *
 * Manages a collection of Employee records.
 * Configured with a REST proxy to communicate with the Spring Boot backend.
 * Supports sorting, filtering, and pagination.
 */
Ext.define('EmployeeApp.store.EmployeeStore', {
    extend: 'Ext.data.Store',

    model: 'EmployeeApp.model.Employee',

    storeId: 'employeeStore',

    autoLoad: true,

    sorters: [
        {
            property: 'lastName',
            direction: 'ASC'
        }
    ],

    proxy: {
        type: 'rest',
        url: '/api/employees',
        reader: {
            type: 'json'
        },
        writer: {
            type: 'json',
            writeAllFields: true
        },
        listeners: {
            exception: function (proxy, response, operation) {
                Ext.MessageBox.show({
                    title: 'Server Error',
                    msg: 'Failed to ' + operation.action + ' employee data. Please try again.',
                    icon: Ext.MessageBox.ERROR,
                    buttons: Ext.Msg.OK
                });
            }
        }
    },

    pageSize: 25
});
