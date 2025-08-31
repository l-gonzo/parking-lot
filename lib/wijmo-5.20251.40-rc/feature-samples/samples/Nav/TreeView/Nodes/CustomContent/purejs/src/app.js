import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
import * as wjNav from '@mescius/wijmo.nav';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    //
    // create the tree
    var tree = new wjNav.TreeView('#theTree', {
        itemsSource: getData(),
        displayMemberPath: 'header',
        childItemsPath: 'items',
        showCheckboxes: true,
        checkedMemberPath: 'checked',
        formatItem: function (s, e) {
            if (e.dataItem.newItem) {
                let img = wjCore.createElement('<img class="new-icon" src="resources/new.png">');
                e.element.appendChild(img);
            }
        }
    });
}
