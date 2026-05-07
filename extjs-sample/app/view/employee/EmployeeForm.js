/**
 * Employee Form Window
 *
 * A modal window containing a form for creating or editing employee records.
 * Includes field validations and save/cancel buttons.
 */
Ext.define('EmployeeApp.view.employee.EmployeeForm', {
    extend: 'Ext.window.Window',
    alias: 'widget.employee-form',

    title: 'Employee Details',
    width: 450,
    modal: true,
    resizable: false,
    layout: 'fit',

    items: [
        {
            xtype: 'form',
            bodyPadding: 15,
            border: false,
            defaults: {
                anchor: '100%',
                labelWidth: 100,
                msgTarget: 'under'
            },
            items: [
                {
                    xtype: 'hiddenfield',
                    name: 'id'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'First Name',
                    name: 'firstName',
                    allowBlank: false,
                    minLength: 2,
                    maxLength: 50,
                    emptyText: 'Enter first name'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'Last Name',
                    name: 'lastName',
                    allowBlank: false,
                    minLength: 2,
                    maxLength: 50,
                    emptyText: 'Enter last name'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'Email',
                    name: 'email',
                    allowBlank: false,
                    vtype: 'email',
                    emptyText: 'Enter email address'
                },
                {
                    xtype: 'combobox',
                    fieldLabel: 'Department',
                    name: 'department',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name'],
                        data: [
                            { name: 'Engineering' },
                            { name: 'Marketing' },
                            { name: 'HR' },
                            { name: 'Finance' },
                            { name: 'Operations' }
                        ]
                    }),
                    displayField: 'name',
                    valueField: 'name',
                    queryMode: 'local',
                    forceSelection: false,
                    editable: true,
                    emptyText: 'Select or type department'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'Title',
                    name: 'title',
                    emptyText: 'Enter job title'
                }
            ]
        }
    ],

    buttons: [
        {
            text: 'Save',
            action: 'saveEmployee',
            formBind: true
        },
        {
            text: 'Cancel',
            handler: function (btn) {
                btn.up('window').close();
            }
        }
    ]
});
