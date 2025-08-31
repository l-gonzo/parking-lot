DataMaps
========

In many situations, you may want columns to map values so cells display a value that is
different from what is actually stored in the grid. 
You can accomplish this with the [formatItem](/wijmo/api/classes/wijmo_grid.flexgrid.html#formatitem) event, but the [FlexGrid](/wijmo/api/classes/wijmo_grid.flexgrid.html) provides a
better alternative: [DataMaps](/wijmo/api/classes/wijmo_grid.datamap.html).

If you set a column's [dataMap](/wijmo/api/classes/wijmo_grid.column.html#datamap) property to an instance of a [DataMap](/wijmo/api/classes/wijmo_grid.datamap.html), the grid will
use it to look up display values for each data item, and will provide a drop-down list with
valid items to use when editing the cells.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [DataMaps Documentation](/wijmo/docs/Topics/Grid/Editing/DataMaps#datamaps-in-flexgrid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)