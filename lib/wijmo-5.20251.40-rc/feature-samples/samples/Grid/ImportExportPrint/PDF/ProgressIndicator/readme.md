Progress Indicator (PDF)
============================

The sample demonstrates how to export [FlexGrid](/wijmo/api/classes/wijmo_grid.flexgrid.html) content to PDF files asynchronously, display a progress indicator and cancel the export.

The **progress** argument of the [PdfWebWorkerClient's](/wijmo/api/classes/wijmo_grid_pdf.pdfwebworkerclient.html) [exportGrid](/wijmo/api/classes/wijmo_grid_pdf.pdfwebworkerclient.html#exportgrid) method is used to track the export progress, the
web worker's **terminate** method is used to cancel the export.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)