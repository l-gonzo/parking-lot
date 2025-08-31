import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { createElement, DataType } from '@mescius/wijmo';
import { ODataVirtualCollectionView } from '@mescius/wijmo.odata';
import { FlexGrid } from '@mescius/wijmo.grid';
import { FlexGridFilter } from '@mescius/wijmo.grid.filter';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // get order details into a ODataVirtualCollectionView
    const url = "https://demodata.mescius.io/adventureworks/odata/v1/";
    const tableName = "SalesOrderHeaders";
    const fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
    var virtualDetails = new ODataVirtualCollectionView(url, tableName, {
        fields: fields,
        groupOnServer: true,
        groupDescriptions: ['AccountNumber'],
        loading: () => toggleSpinner(theVirtualGrid, true),
        loaded: () => toggleSpinner(theVirtualGrid, false)
    });
    // show the data on a grid
    var theVirtualGrid = new FlexGrid('#theVirtualGrid', {
        itemsSource: virtualDetails,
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
    });
    new FlexGridFilter(theVirtualGrid, {
        defaultFilterType: 'Condition'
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
