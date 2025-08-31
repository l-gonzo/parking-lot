Aggregates
==========

FlexGrid's columns have an [aggregate](/wijmo/api/classes/wijmo_grid.column.html#aggregate) property that allows you to show data summaries for the whole grid or for each group. To show group aggregates, set the [aggregate](/wijmo/api/classes/wijmo_grid.column.html#aggregate) property on the columns that you want to aggregate, and create groups by dragging the column headers into the group panel above the grid. Notice how the group rows contain the sum of the 'Sales' and 'Expenses' columns for each group. The aggregates are updated automatically when you edit the data.

Group aggregates can adjust their display positions with the [groupSummaryPosition](/wijmo/api/classes/wijmo_grid.flexgrid.html#groupsummaryposition) property, which offers Top (the default), Bottom, and Auto options. In the Auto setting, the Group Summary Row appears at the bottom of the group when it is expanded, and at the top when the group is collapsed. Notice the shift in the position of group summaries when you change the Group Summary Position value via the dropdown menu.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [Aggregate Groups Documentation](/wijmo/docs/Topics/Grid/Aggregation/Aggregate-Group) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)