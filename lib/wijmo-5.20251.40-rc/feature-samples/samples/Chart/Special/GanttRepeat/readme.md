GanttRepeat
===========

Gantt charts illustrate project schedules. They show the start and finish dates of each task and typically add information such as the completion state of each task and dependencies between tasks.

This sample shows how you can use the [FlexChart](/wijmo/api/classes/wijmo_chart.flexchart.html) to create a Gantt chart with repeating tasks.

It does this by adding data items with the same (numeric) "X" value.

The Y axis has an [itemFormatter](/wijmo/api/classes/wijmo_chart.axis.html#itemformatter) that replaces the bound X values (index) with the task names.

[Learn about FlexChart](/wijmo-flexchart) | [FlexChart API Reference](/wijmo/api/classes/wijmo_chart.flexchart.html)