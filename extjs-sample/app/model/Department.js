/**
 * Department Model
 *
 * Defines the data structure for a Department record.
 */
Ext.define('EmployeeApp.model.Department', {
    extend: 'Ext.data.Model',

    fields: [
        { name: 'id', type: 'int' },
        { name: 'name', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'location', type: 'string' }
    ],

    validations: [
        { type: 'presence', field: 'name' }
    ],

    proxy: {
        type: 'rest',
        url: '/api/departments',
        reader: {
            type: 'json',
            root: 'data'
        },
        writer: {
            type: 'json',
            writeAllFields: true
        }
    }
});
