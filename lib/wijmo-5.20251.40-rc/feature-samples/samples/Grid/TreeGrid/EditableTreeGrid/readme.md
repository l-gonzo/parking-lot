Editable TreeGrid
===================

If you use FlexGrid's [childItemsPath](/wijmo/api/classes/wijmo_grid.flexgrid.html#childitemspath) to show the data as a TreeGrid, the resulting grid will be read-only by default. This happens because every row in a TreeGrid is a [GroupRow](/wijmo/api/classes/wijmo_grid.grouprow.html), and group rows are read-only by default. If you want your TreeGrid to be editable, handle the [loadedRows](/wijmo/api/classes/wijmo_grid.flexgrid.html#loadedrows) event to set the [isReadOnly](/wijmo/api/classes/wijmo_grid.row.html#isreadonly) property of every row to false.

[Learn about TreeGrid](/wijmo/flexgrid-javascript-data-grid/treegrid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)