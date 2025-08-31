import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import ReactDOM from "react-dom/client";
import React from "react";
import * as wjNav from "@mescius/wijmo.react.nav";
import "./app.css";
import { PartialNodeLoader } from "./LazyLoadTreeView";
import * as DataService from "./data";
function App() {
    const [data, setData] = React.useState(DataService.getData(3, 40));
    function initTreeView(theTree) {
        // Enable partial lazy loading.
        // Nodes are loaded lazily and added to the TreeView when the 'Load More' button is clicked,
        // in increments of the specified pageSize.
        // Ensure the lazyLoadFunction is assigned to the TreeView before invoking this function.
        new PartialNodeLoader(theTree, 5, (treeView) => {
            const level = 3;
            const nodesPerLevel = 10;
            return Promise.resolve(DataService.getData(level, nodesPerLevel, treeView.itemsSource.length));
        });
    }
    function lazyLoadFunction(node, callback) {
        setTimeout(function () {
            var data = DataService.getData(node.level + 2, 50);
            callback(data); // return result to control
        }, 1000); // mock server delay
    }
    return (<div>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" autoCollapse={false} lazyLoadFunction={lazyLoadFunction} initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById("app");
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
