TreeGrid
==========

Build powerful TreeGrids in JavaScript with FlexGrid. If your data items contain collections of child items, you may use FlexGrid's [childItemsPath](/wijmo/api/classes/wijmo_grid.flexgrid.html#childitemspath) to show the data as a TreeGrid. For example, consider a list of 'person' objects which have a 'children' property. The 'children' property contains an array of more person objects. This is sometimes called a _homogeneous_ hierarchy. The TreeGrid below was built by binding the grid to the top-level persons list and setting the [childItemsPath](/wijmo/api/classes/wijmo_grid.flexgrid.html#childitemspath) property to 'children':

[Learn about TreeGrid](/wijmo/flexgrid-javascript-data-grid/treegrid) | [TreeGrid with childItemsPath Documentation](/wijmo/docs/Topics/Grid/TreeGrid/TreeGrid-Using-ChildItemsPath) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)