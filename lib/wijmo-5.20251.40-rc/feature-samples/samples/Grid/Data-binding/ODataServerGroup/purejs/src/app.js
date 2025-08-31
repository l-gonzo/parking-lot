import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { createElement, DataType } from '@mescius/wijmo';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import { FlexGrid } from '@mescius/wijmo.grid';
import { FlexGridFilter } from '@mescius/wijmo.grid.filter';
import { CollectionViewNavigator } from '@mescius/wijmo.input';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    let url = "https://demodata.mescius.io/adventureworks/odata/v1/";
    let tableName = "SalesOrderHeaders";
    let fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
    let cvSettings = {
        fields: fields,
        sortOnServer: true,
        filterOnServer: true,
        pageOnServer: true,
        groupOnServer: true,
        groupLazyLoading: true,
        pageSize: 10,
        groupDescriptions: ['AccountNumber'],
        loading: () => toggleSpinner(theGrid, true),
        loaded: () => toggleSpinner(theGrid, false)
    };
    // create the grid to show the data
    let theGrid = new FlexGrid('#theGrid', {
        isReadOnly: true,
        autoGenerateColumns: false,
        columns: [
            { binding: 'AccountNumber', header: 'Account Number', visible: false, dataType: DataType.String },
            { binding: 'PurchaseOrderNumber', header: 'Purchase Order Number', dataType: DataType.String, width: '*', minWidth: 200 },
            { binding: "SalesOrderNumber", header: "Sales Order Number", dataType: DataType.String, width: '*', minWidth: 200 },
            { binding: "SubTotal", header: "Sub Total", dataType: DataType.Number },
            { binding: "TaxAmt", header: "Tax Amount", dataType: DataType.Number },
            { binding: "Freight", header: "Freight", dataType: DataType.Number },
            { binding: "TotalDue", header: "Total Due", dataType: DataType.Number },
            { binding: "ModifiedDate", header: "Modified Date", dataType: DataType.Date }
        ],
        //create ODataCollectionView instance  
        itemsSource: new ODataCollectionView(url, tableName, cvSettings)
    });
    // add the filter with Condition filter as default 
    new FlexGridFilter(theGrid, {
        defaultFilterType: 'Condition'
    });
    //apply paging
    const pager = new CollectionViewNavigator('#pager', {
        cv: theGrid.collectionView,
        byPage: true
    });
    document.getElementById("feature-options").addEventListener('click', (e) => {
        const element = e.target;
        const pageChecker = document.getElementById('paging');
        // to avoid click for label
        switch (element && element.id) {
            case 'groupServer':
                cvSettings.groupLazyLoading = false;
                break;
            case 'lazyload':
                cvSettings.groupLazyLoading = true;
                break;
            case 'paging':
                cvSettings.pageSize = pageChecker.checked ? 10 : 0;
                pager.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
                break;
        }
        if (element.tagName == "INPUT") {
            const cv = new ODataCollectionView(url, tableName, cvSettings);
            theGrid.itemsSource = cv;
            pager.cv = cv;
        }
    });
}
//show gif loader while data loading
function toggleSpinner(grid, show) {
    let _rect = grid.controlRect;
    let elem = grid.hostElement.querySelector('.spinner');
    if (!elem)
        elem = createElement(`<div class='spinner' style="left:${_rect.left}px;top:${_rect.top}px;width:${_rect.width}px;height:${_rect.height}px;"><img src="resources/Rounded%20blocks.gif"></div>`, grid.hostElement);
    elem.style.display = show ? 'block' : 'none';
}
