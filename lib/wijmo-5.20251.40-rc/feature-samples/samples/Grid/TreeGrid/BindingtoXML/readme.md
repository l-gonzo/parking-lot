Binding TreeGrid to XML Documents
=================================

This sample shows how you create a TreeGrid by using XML documents as a hierarchical data source for the FlexGrid control. It uses a **DOMParser** object to parse an XML string into a Document object and loops through the Document to build an array with "category" items, each with a "products" array. The array is used as an [itemsSource](/wijmo/api/classes/wijmo_grid.flexgrid.html#itemssource) and the [childItemsPath](/wijmo/api/classes/wijmo_grid.flexgrid.html#childitemspath) property is used to show the products for each category as a TreeGrid.

[Learn about TreeGrid](/wijmo/flexgrid-javascript-data-grid/treegrid) | [Binding to XML Documentation](/wijmo/docs/Topics/Grid/TreeGrid/TreeGrid-Bound-To-XML) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)