/**
 * Employee Model
 *
 * Defines the data structure for an Employee record.
 * Includes field definitions, validations, and proxy configuration.
 */
Ext.define('EmployeeApp.model.Employee', {
    extend: 'Ext.data.Model',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'firstName', type: 'string' },
        { name: 'lastName', type: 'string' },
        { name: 'email', type: 'string' },
        { name: 'department', type: 'string' },
        { name: 'title', type: 'string' }
    ],

    validations: [
        { type: 'presence', field: 'firstName' },
        { type: 'presence', field: 'lastName' },
        { type: 'presence', field: 'email' },
        { type: 'length', field: 'firstName', min: 2, max: 50 },
        { type: 'length', field: 'lastName', min: 2, max: 50 },
        { type: 'format', field: 'email', matcher: /^[\w.-]+@[\w.-]+\.\w+$/ }
    ],

    proxy: {
        type: 'rest',
        url: '/api/employees',
        reader: {
            type: 'json',
            root: 'data',
            successProperty: 'success'
        },
        writer: {
            type: 'json',
            writeAllFields: true
        }
    }
});
