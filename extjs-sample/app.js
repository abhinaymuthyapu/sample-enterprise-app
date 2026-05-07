/**
 * ExtJS Sample Application - Employee Management System
 *
 * This application demonstrates:
 * - MVC architecture with ExtJS
 * - Models with validations and field definitions
 * - Stores with proxy configurations for REST API communication
 * - Views including grids, forms, and panels
 * - Controllers with event handling
 */
Ext.application({
    name: 'EmployeeApp',

    appFolder: 'app',

    controllers: [
        'EmployeeController'
    ],

    launch: function () {
        Ext.create('Ext.container.Viewport', {
            layout: 'border',
            items: [
                {
                    xtype: 'panel',
                    region: 'north',
                    height: 60,
                    html: '<div class="app-header">' +
                          '<h1>Employee Management System</h1>' +
                          '<span class="subtitle">Built with ExtJS</span>' +
                          '</div>',
                    bodyStyle: 'background: #2c3e50; color: #fff;'
                },
                {
                    xtype: 'employee-panel',
                    region: 'center'
                }
            ]
        });
    }
});
