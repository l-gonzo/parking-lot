AutoComplete Filtering
======================

The [AutoComplete](/wijmo/api/classes/wijmo_input.autocomplete.html) control takes control of its source [collectionView](/wijmo/api/classes/wijmo_input.autocomplete.html#collectionview) filtering in order to show only items that match what the user typed.

If you want to keep control of the filter, set the [itemsSource](/wijmo/api/classes/wijmo_input.autocomplete.html#itemssource) property to your [CollectionView's](/wijmo/api/classes/wijmo.collectionview.html) [items](/wijmo/api/classes/wijmo.collectionview.html#items) property. The [AutoComplete](/wijmo/api/classes/wijmo_input.autocomplete.html) will create a new [CollectionView](/wijmo/api/classes/wijmo.collectionview.html) for its internal use, and the original filtering will be preserved.

For example, the AutoComplete below uses a filtered CollectionView as its [itemsSource](/wijmo/api/classes/wijmo_input.autocomplete.html#itemssource). The filter remains active while searching for items as the user types:

[Learn about Input Controls](/wijmo/input-controls-javascript) | [Filtering Documentation](/wijmo/docs/Topics/Input/AutoComplete/Filtering) | [AutoComplete API Reference](/wijmo/api/classes/wijmo_input.autocomplete.html)