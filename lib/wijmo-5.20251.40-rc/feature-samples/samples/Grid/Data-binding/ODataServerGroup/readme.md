ODataCollectionView with Server-based Grouping
===================

Wijmo includes an [ODataCollectionView](/wijmo/api/classes/wijmo_odata.odatacollectionview.html) class that extends [ODataCollectionView](/wijmo/api/classes/wijmo_odata.odatacollectionview.html) to provide 
support for **OData** sources. 

To use the [ODataCollectionView](/wijmo/api/classes/wijmo_odata.odatacollectionview.html) class, create a new instance passing the URL of the data service, 
the name of the table you want to access, any optional parameters such as the fields you want to 
retrieve and whether you want filtering, sorting, and paging to be performed on the server or on
the client.

[OData](https://www.odata.org/) is an 
[OASIS standard](https://www.oasis-open.org/committees/tc_home.php?wg_abbrev=odata) 
that defines a set of best practices for building and consuming RESTful APIs.  OData adds [aggregation support](https://devblogs.microsoft.com/odata/aggregation-extensions-in-odata-asp-net-core/) from OData 7.0 onwards.

[ODataCollectionView](/wijmo/api/classes/wijmo_odata.odatacollectionview.html) class allows to perform server-based grouping. For this, `groupOnServer` should be set to true. The class would verify if grouping is supported by the OData API.

> The error would be thrown and execution would be stop if the provided OData API does not support server-based grouping.

Addition to server-based grouping, [ODataCollectionView](/wijmo/api/classes/wijmo_odata.odatacollectionview.html) class provides group lazy-loading supports. This feature would load only top level groups at first. The rest data would be loaded on demand by expanding the targetted group by calling `lazyLoadGroup`. This method call handled internally for grid instances.
To enable group lazy-loading, `groupLazyLoading` property should be  set to true. 


[Learn about FlexGrid](/wijmo/flexgrid-javascript-data-grid) | [ODataCollectionView Documentation](/wijmo/docs/Topics/Grid/DataBinding/Binding-to-OData) | [FlexGrid API Reference](/wijmo/api/classes/wijmo_grid.flexgrid.html)