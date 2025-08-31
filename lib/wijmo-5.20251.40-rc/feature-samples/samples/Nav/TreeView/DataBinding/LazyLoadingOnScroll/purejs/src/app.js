import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjNav from '@mescius/wijmo.nav';
import { PartialNodeLoader } from './LazyLoadTreeView';
import { getData } from './data';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    // create the tree
    var theTree = new wjNav.TreeView('#theTree', {
        itemsSource: getData(3, 40),
        displayMemberPath: 'header',
        childItemsPath: 'items',
        lazyLoadFunction: lazyLoadFunction,
        autoCollapse: false,
    });
    // Enable partial lazy loading.
    // Nodes are loaded lazily and added to the TreeView when the 'Load More' button is clicked,
    // in increments of the specified pageSize.
    // Ensure the lazyLoadFunction is assigned to the TreeView before invoking this function.
    new PartialNodeLoader(theTree, 5, (treeView) => {
        const level = 3;
        const nodesPerLevel = 10;
        return Promise.resolve(getData(level, nodesPerLevel, treeView.itemsSource.length));
    });
    function lazyLoadFunction(node, callback) {
        setTimeout(function () {
            var data = getData(node.level + 2, 50);
            callback(data); // return result to control
        }, 1000); // 1 sec http delay
    }
}
