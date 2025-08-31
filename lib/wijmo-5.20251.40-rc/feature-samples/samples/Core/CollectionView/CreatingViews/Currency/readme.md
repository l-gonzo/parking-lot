CollectionView Currency
=======================

The [CollectionView](/wijmo/api/classes/wijmo.collectionview.html) has a [currentItem](/wijmo/api/classes/wijmo.collectionview.html#currentitem) property that identifies the item that is currently active. This property is used by all Wijmo controls that support binding to lists and selection.

The sample below implements a simple master/detail screen. When users select a country from the [ComboBox](/wijmo/api/classes/wijmo_input.combobox.html), the current item changes. This raises the [currentChanged](/wijmo/api/classes/wijmo.collectionview.html#currentchanged) event which is used to update the elements that show the current item's details.

[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [Creating Views Documentation](/wijmo/docs/Topics/Wijmo/Collections/Creating-Views) | [CollectionView API Reference](/wijmo/api/classes/wijmo.collectionview.html)