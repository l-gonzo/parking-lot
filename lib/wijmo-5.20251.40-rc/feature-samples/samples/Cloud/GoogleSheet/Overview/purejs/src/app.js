import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { GoogleSheet } from '@mescius/wijmo.cloud';
import { ComboBox } from '@mescius/wijmo.input';
import { FlexGrid, DataMap } from '@mescius/wijmo.grid';
import { FlexChart } from '@mescius/wijmo.chart';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the GoogleSheet data source
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    const SHEET_ID_NW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
    let gsNWind = new GoogleSheet(SHEET_ID_NW, API_KEY, {
        sheets: ['Products', 'Categories', 'Suppliers']
    });
    // add a ComboBox so users can see and select product categories:
    new ComboBox('#categoryCombo', {
        placeholder: '(All Categories)',
        isRequired: false,
        displayMemberPath: 'CategoryName',
        itemsSource: gsNWind.getSheet('Categories'),
        selectedIndexChanged: (s, e) => {
            let cat = s.selectedItem;
            gsNWind.getSheet('Products').filter = (item => {
                return cat == null || cat.CategoryID == item.CategoryID;
            });
        }
    });
    // show products for the selected category as a grid
    let supplierMap = new DataMap(gsNWind.getSheet('Suppliers'), 'SupplierID', 'CompanyName');
    new FlexGrid('#productGrid', {
        selectionMode: 'MultiRange',
        showMarquee: true,
        isReadOnly: true,
        autoGenerateColumns: false,
        columns: [
            { binding: 'ProductName', header: 'Product Name', width: 200 },
            { binding: 'UnitPrice', header: 'Unit Price', format: 'n2' },
            { binding: 'QuantityPerUnit', header: 'Quantity Per Unit', width: 150 },
            { binding: 'SupplierID', header: 'Supplier', dataMap: supplierMap, width: 200 },
            { binding: 'UnitsInStock', header: 'In Stock', format: 'n0' },
            { binding: 'UnitsOnOrder', header: 'On Order', format: 'n0' },
        ],
        itemsSource: gsNWind.getSheet('Products')
    });
    // show products for the selected category as a chart
    new FlexChart('#productChart', {
        chartType: 'Bar',
        axisX: { majorGrid: true, axisLine: false },
        axisY: { majorGrid: false, axisLine: false, reversed: true },
        legend: { position: 'Bottom' },
        bindingX: 'ProductName',
        series: [
            { binding: 'UnitPrice', name: 'Product Unit Prices (US$)' }
        ],
        itemsSource: gsNWind.getSheet('Products')
    });
}
