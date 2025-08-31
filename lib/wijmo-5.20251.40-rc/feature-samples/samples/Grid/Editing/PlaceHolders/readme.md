Editing Placeholder
=======

The FlexGrid control support showPlaceHolders property which specify the control should use the column headers as placeholders when editing cells. 

The default value for this property is false.

This property only works with the grid's built-in editor. If you are using custom editors (see the Column.editor property), then you are responsible for setting the placeholder property on those.

The Internet Explorer browser does not show input placeholders on focused input elements, so this property is not useful in IE.

The grid also allows user customize the content of place holder of column by setting column.placeholder. See the 'Country' column in the sample for example.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)