/**
 * Main Viewport
 *
 * The main application viewport that uses a border layout.
 * Contains the navigation panel (west), header (north), and content area (center).
 */
Ext.define('EmployeeApp.view.main.MainView', {
    extend: 'Ext.container.Viewport',
    alias: 'widget.app-main',

    layout: 'border',

    items: [
        {
            xtype: 'panel',
            region: 'north',
            height: 60,
            html: '<div class="app-header">' +
                  '<h1>Employee Management System</h1>' +
                  '<span class="subtitle">ExtJS MVC Application</span>' +
                  '</div>',
            bodyStyle: 'background: #2c3e50; color: #fff;'
        },
        {
            xtype: 'treepanel',
            region: 'west',
            title: 'Navigation',
            width: 200,
            collapsible: true,
            rootVisible: false,
            store: Ext.create('Ext.data.TreeStore', {
                root: {
                    expanded: true,
                    children: [
                        {
                            text: 'Employees',
                            leaf: true,
                            iconCls: 'icon-employees'
                        },
                        {
                            text: 'Departments',
                            leaf: true,
                            iconCls: 'icon-departments'
                        },
                        {
                            text: 'Reports',
                            expanded: true,
                            children: [
                                { text: 'By Department', leaf: true },
                                { text: 'By Title', leaf: true }
                            ]
                        }
                    ]
                }
            })
        },
        {
            xtype: 'employee-panel',
            region: 'center'
        }
    ]
});
