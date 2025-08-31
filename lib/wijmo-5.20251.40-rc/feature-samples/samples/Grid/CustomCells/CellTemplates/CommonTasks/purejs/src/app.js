import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo-core.css';
import './styles.css';
import * as wijmo from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.grid';
import { getData, getProducts, getColors, getCountryMap } from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the grid with cell templates
    new FlexGrid('#theGrid', {
        showMarquee: true,
        showSelectedHeaders: 'All',
        selectionMode: 'MultiRange',
        headersVisibility: 'Column',
        autoGenerateColumns: false,
        columns: [
            { binding: 'id', header: 'ID', isReadOnly: true, width: '.5*' },
            { binding: 'date', header: 'Date', width: '*' },
            { binding: 'product', header: 'Product', dataMap: getProducts(), width: '*' },
            {
                binding: 'country', header: 'Country', dataMap: getCountryMap(), width: '*',
                cellTemplate: (ctx) => (`<span class="flag-icon flag-icon-${ctx.col.dataMap.getDataItem(ctx.value).flag}"></span> ${ctx.text}`)
            },
            {
                binding: 'color', header: 'Color', dataMap: getColors(), width: '*',
                cellTemplate: (ctx) => (`<span class="color-tile" style="background:${ctx.value}"></span> ${ctx.value}`)
            },
            { binding: 'value', header: 'Value', format: 'c0', width: '*' },
            {
                binding: 'change', header: 'Change', align: 'center', format: 'p0', width: '*',
                cellTemplate: (ctx) => (`<span class=${ctx.value > 0 ? "change-up" : "change-down"}>${wijmo.Globalize.format(ctx.value, ctx.col.format)}</span>`)
            },
        ],
        itemsSource: getData()
    });
}
