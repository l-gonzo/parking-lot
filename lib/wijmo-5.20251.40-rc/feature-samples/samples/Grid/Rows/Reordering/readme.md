Reordering
==========

The [allowDragging](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowdragging) property 
can be used to enable row and/or column dragging within [FlexGrid](/wijmo/api/classes/wijmo_grid.flexgrid.html) controls. 
By default, it is set to allow dragging columns but not rows.

This setting works well for bound data. When the grid is bound to a data source, columns have bindings that move along 
with the columns and to not affect the data source. Rows, on the other hand, have references to the data objects they 
represent; if they move, they become out of sync with the data source.

Furthermore, data sources are often sorted, and in this case the row order is determined by the sorting algorithm, 
which is not compatible with explicit positions set by dragging the rows.

This sample shows how you can implement row dragging in bound grids. This requires two steps:

* Set the grid's [allowSorting](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowsorting) property to false to prevent users from sorting the data.

* Handle the grid's [draggedRow](/wijmo/api/classes/wijmo_grid.flexgrid.html#draggedrow) event to change the order of the items in the data source to match the new row order.

Try dragging rows into new positions by dragging them by the row header.

**Note**: To enable drag/drop operations on touch devices, your project should 
import the '@mescius/wijmo.touch' module.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)