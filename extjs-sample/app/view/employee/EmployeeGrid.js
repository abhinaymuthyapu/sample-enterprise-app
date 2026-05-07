/**
 * Employee Grid Panel
 *
 * Displays a list of employees in a sortable, filterable grid.
 * Includes toolbar actions for adding, editing, and deleting employees.
 */
Ext.define('EmployeeApp.view.employee.EmployeeGrid', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.employee-grid',

    title: 'Employees',
    store: 'EmployeeStore',

    columns: [
        {
            text: 'ID',
            dataIndex: 'id',
            width: 60,
            sortable: true
        },
        {
            text: 'First Name',
            dataIndex: 'firstName',
            flex: 1,
            sortable: true
        },
        {
            text: 'Last Name',
            dataIndex: 'lastName',
            flex: 1,
            sortable: true
        },
        {
            text: 'Email',
            dataIndex: 'email',
            flex: 1.5,
            sortable: true
        },
        {
            text: 'Department',
            dataIndex: 'department',
            flex: 1,
            sortable: true
        },
        {
            text: 'Title',
            dataIndex: 'title',
            flex: 1,
            sortable: true
        },
        {
            xtype: 'actioncolumn',
            text: 'Actions',
            width: 100,
            items: [
                {
                    iconCls: 'icon-edit',
                    tooltip: 'Edit Employee',
                    handler: function (grid, rowIndex) {
                        var record = grid.getStore().getAt(rowIndex);
                        grid.up('employee-panel').fireEvent('editEmployee', record);
                    }
                },
                {
                    iconCls: 'icon-delete',
                    tooltip: 'Delete Employee',
                    handler: function (grid, rowIndex) {
                        var record = grid.getStore().getAt(rowIndex);
                        grid.up('employee-panel').fireEvent('deleteEmployee', record);
                    }
                }
            ]
        }
    ],

    dockedItems: [
        {
            xtype: 'toolbar',
            dock: 'top',
            items: [
                {
                    text: 'Add Employee',
                    iconCls: 'icon-add',
                    action: 'addEmployee'
                },
                '-',
                {
                    text: 'Refresh',
                    iconCls: 'icon-refresh',
                    action: 'refreshList'
                },
                '->',
                {
                    xtype: 'textfield',
                    emptyText: 'Search by name...',
                    width: 200,
                    listeners: {
                        change: function (field, newValue) {
                            var store = field.up('gridpanel').getStore();
                            store.clearFilter();
                            if (newValue) {
                                store.filter([
                                    {
                                        filterFn: function (record) {
                                            var name = (record.get('firstName') + ' ' + record.get('lastName')).toLowerCase();
                                            return name.indexOf(newValue.toLowerCase()) !== -1;
                                        }
                                    }
                                ]);
                            }
                        }
                    }
                }
            ]
        },
        {
            xtype: 'pagingtoolbar',
            dock: 'bottom',
            store: 'EmployeeStore',
            displayInfo: true,
            displayMsg: 'Displaying employees {0} - {1} of {2}',
            emptyMsg: 'No employees to display'
        }
    ],

    viewConfig: {
        stripeRows: true,
        emptyText: 'No employees found'
    }
});
