/**
 * Department Store
 *
 * Manages a collection of Department records.
 * Used to populate department dropdowns in forms.
 */
Ext.define('EmployeeApp.store.DepartmentStore', {
    extend: 'Ext.data.Store',

    model: 'EmployeeApp.model.Department',

    storeId: 'departmentStore',

    autoLoad: true,

    proxy: {
        type: 'rest',
        url: '/api/departments',
        reader: {
            type: 'json'
        }
    },

    sorters: [
        {
            property: 'name',
            direction: 'ASC'
        }
    ]
});
