Series Picker
===================

You can easily implement a series-picker UI using [FlexChart's](/wijmo/api/classes/wijmo_chart.flexchart.html) [series](/wijmo/api/classes/wijmo_chart.flexchart.html#series) property, a [ListBox](/wijmo/api/classes/wijmo_input.listbox.html) control, and Wijmo's [showPopup](/wijmo/api/index.html#showpopup) and [hidePopup](/wijmo/api/index.html#hidepopup) methods.

For example, the chart below starts with an auto-generated set of series. Click the gear icon at the top-left corner to show a [ListBox](/wijmo/api/classes/wijmo_input.listbox.html) where you can select the series you want to display.

Note that you can achieve a similar result by setting the chart's [legendToggle](/wijmo/api/classes/wijmo_chart.flexchart.html#legendtoggle) property to true. Once you do that, the legend itself acts as a series picker: clicking any series name in the legend toggles its visibility.

[Learn about FlexChart](/wijmo-flexchart) | [FlexChart API Reference](/wijmo/api/classes/wijmo_chart.flexchart.html)