Selecting Columns
=================

By using FlexGrid's [allowSorting](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowsorting), [allowDragging](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowdragging) and [selectionMode](/wijmo/api/classes/wijmo_grid.flexgrid.html#selectionmode) properties, you can incorperate Excel-style column selection functionality within FlexGrid.

First, set [allowSorting](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowsorting) and [allowDragging](/wijmo/api/classes/wijmo_grid.flexgrid.html#allowdragging) to false. This prevents sort and drag operations from interfering with click events used to select columns.

Second, set [selectionMode](/wijmo/api/classes/wijmo_grid.flexgrid.html#selectionmode) to 'MultiRange', so users will be able to click the column headers to select columns, or ctrl+click to toggle the selected state of specific columns.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)