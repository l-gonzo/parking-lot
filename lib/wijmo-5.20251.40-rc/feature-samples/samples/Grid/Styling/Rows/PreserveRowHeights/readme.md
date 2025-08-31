Preserve Row Heights
====================

When the data source changes, the [FlexGrid](/wijmo/api/classes/wijmo_grid.flexgrid.html) control automatically re-generates all rows, and resets their sizes to the original values. This sample shows how you can preserve the row heights when the data is refreshed. It uses the [loadingRows](/wijmo/api/classes/wijmo_grid.flexgrid.html#loadingrows) event to save the original row heights and the [loadedRows](/wijmo/api/classes/wijmo_grid.flexgrid.html#loadedrows) event to restore them.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)