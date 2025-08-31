PivotGrid with Sparklines
====================

You can use the [formatItem](/wijmo/api/classes/wijmo_olap.pivotgrid.html#formatitem) event to add custom content such as sparklines and sparkbars to grid cells. This example adds two extra fields to a [PivotEngine](/wijmo/api/classes/wijmo_olap.pivotengine.html) and uses the [formatItem](/wijmo/api/classes/wijmo_olap.pivotgrid.html#formatitem) event to add sparklines and sparkbars to the extra fields. The engine's [getDetail](/wijmo/api/classes/wijmo_olap.pivotengine.html#getdetail) method is also used retrieve the detail records for each cell and uses that data to build svg elements displayed in each cell.

[Learn about OLAP](/wijmo-olap) | [PivotGrid API Reference](/wijmo/api/classes/wijmo_olap.pivotgrid.html)