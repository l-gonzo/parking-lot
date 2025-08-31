import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo-core.css';
import './styles.css';
import { FlexGrid } from '@mescius/wijmo.grid';
import * as DataService from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the grid with cell templates
    new FlexGrid('#theGrid', {
        autoGenerateColumns: false,
        columns: [
            {
                header: 'Country', binding: 'country', width: '*',
                cellTemplate: '<img src="resources/${item.country}.png" aria-label="${item.country}"/> ${text}'
            },
            {
                header: 'Downloads', binding: 'downloads', width: 170, aggregate: 'Sum',
                cellTemplate: (ctx) => (`<span class=${ctx.item.downloads > 10000 ? "high-val" : "low-val"}>${ctx.text}</span>`)
            }
        ],
        itemsSource: DataService.getCv()
    });
}
