FrozenCells API
========================

The Cell Freeze feature in FlexGrid allows users to lock certain rows and columns, ensuring they remain visible while scrolling through other parts of the grid. Previously, FlexGrid supported freezing cells on the left and top using [FrozenRows](/wijmo/api/classes/wijmo_grid.flexgrid.html#frozenrows) and [FrozenColumns](/wijmo/api/classes/wijmo_grid.flexgrid.html#frozencolumns). The feature has now been enhanced with the [FrozenCells](/wijmo/api/classes/wijmo_grid.flexgrid.html#frozencells) to include options for freezing cells on the right and bottom as well.

 Supported Operations
1. Freeze columns on the left or right
2. Freeze rows at the top or bottom
3. Combine one horizontal (left or right) and one vertical (top or bottom) freeze

Important:
While the frozenCells API provides options for all four sides, you can only freeze cells on two sides simultaneously:
- One horizontal side (either left OR right)
- One vertical side (either top OR bottom)

Note: 
- If both left and right are set, left will take effect.
- Similarly, if both top and bottom, top will be applied.


[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)

