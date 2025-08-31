Drop Target Control
===================

The [Column's](/wijmo/api/classes/wijmo_grid.column.html) [allowDragging](/wijmo/api/classes/wijmo_grid.column.html#allowdragging) property provides control over the drag source (which columns may be dragged into new positions). You can get control over the drop target (the column's new position) by handling the [draggingColumnOver](/wijmo/api/classes/wijmo_grid.flexgrid.html#draggingcolumn) event and setting the event's **cancel** parameter to true if the current source/target combination is invalid.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)