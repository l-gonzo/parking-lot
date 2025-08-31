import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjNav from '@mescius/wijmo.nav';
// 
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    new wjNav.TabPanel('#theTabPanel', {
    // selectedIndex: 3 // Europe
    });
}
