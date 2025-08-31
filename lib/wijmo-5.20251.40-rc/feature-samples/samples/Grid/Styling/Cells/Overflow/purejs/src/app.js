import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { FlexGrid } from '@mescius/wijmo.grid';
import { getData } from './data';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    new FlexGrid('#theGrid', {
        alternatingRowStep: 0,
        showMarquee: true,
        showSelectedHeaders: 'All',
        itemsSource: getData()
    });
}
