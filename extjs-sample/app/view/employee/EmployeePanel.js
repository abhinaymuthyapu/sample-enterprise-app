/**
 * Employee Panel
 *
 * The main container panel that holds the employee grid
 * and any detail views. Uses a border layout to organize content.
 */
Ext.define('EmployeeApp.view.employee.EmployeePanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.employee-panel',

    layout: 'border',
    border: false,

    items: [
        {
            xtype: 'employee-grid',
            region: 'center'
        },
        {
            xtype: 'panel',
            region: 'south',
            title: 'Employee Details',
            collapsible: true,
            collapsed: true,
            split: true,
            height: 200,
            bodyPadding: 15,
            tpl: new Ext.XTemplate(
                '<div class="employee-detail">',
                '  <div class="detail-field">',
                '    <span class="detail-label">Name:</span>',
                '    <span class="detail-value">{firstName} {lastName}</span>',
                '  </div>',
                '  <div class="detail-field">',
                '    <span class="detail-label">Email:</span>',
                '    <span class="detail-value"><a href="mailto:{email}">{email}</a></span>',
                '  </div>',
                '  <div class="detail-field">',
                '    <span class="detail-label">Department:</span>',
                '    <span class="detail-value">{department}</span>',
                '  </div>',
                '  <div class="detail-field">',
                '    <span class="detail-label">Title:</span>',
                '    <span class="detail-value">{title}</span>',
                '  </div>',
                '</div>'
            )
        }
    ]
});
