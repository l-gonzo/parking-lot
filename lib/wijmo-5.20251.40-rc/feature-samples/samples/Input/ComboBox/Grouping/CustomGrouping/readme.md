Custom Grouping
================

You can create custom groups that are not based on the the content values bound to the control's [itemsSource](/wijmo/api/classes/wijmo_input.combobox.html#itemssource). To group by calculated values, override the [GroupDescription's](/wijmo/api/classes/wijmo.groupdescription.html) [groupNameFromItem](/wijmo/api/classes/wijmo.groupdescription.html#groupnamefromitem) method. This sample demonstrates this by creating a [GroupDescription](/wijmo/api/classes/wijmo.groupdescription.html) that returns the first letter of the name. This sample groups the data by initial.

[Learn about Input Controls](/wijmo/input-controls-javascript) | [ComboBox Grouping Documentation](/wijmo/docs/Topics/Input/ComboBox/ComboBox-Grouping) | [ComboBox API Reference](/wijmo/api/classes/wijmo_input.combobox.html)