import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import "./app.css";
import ReactDOM from "react-dom/client";
import React, { useRef, useState } from "react";
import { CellMaker } from "@mescius/wijmo.grid.cellmaker";
import { FlexGridFilter } from "@mescius/wijmo.react.grid.filter";
import { FlexGrid, FlexGridCellTemplate, FlexGridColumn, } from "@mescius/wijmo.react.grid";
import { DataMap } from "@mescius/wijmo.grid";
import { ComboBox } from "@mescius/wijmo.input";
import { CollectionView, SortDescription, } from "@mescius/wijmo";
import * as dataService from "./data";
const App = function (prop) {
    //columns definition
    const initialCols = [
        { header: "ID", binding: "id" },
        {
            header: "Country",
            binding: "country",
            width: 200,
        },
        {
            header: "Products",
            binding: "products",
            width: 200,
        },
        { header: "Downloads", binding: "downloads" },
        { header: "Button CellMaker", binding: "button", width: 200 },
    ];
    const [cols, setCols] = useState(initialCols);
    const [data, setData] = useState(new CollectionView(dataService.data));
    const gridRef = useRef(null);
    const filterRef = useRef(null);
    const initGrid = (grid) => {
        grid.draggedColumn.addHandler((s, e) => {
            setCols(JSON.parse(grid.columnLayout).columns);
        });
    };
    const hasTemplate = (binding) => {
        switch (binding) {
            case "downloads":
                return true;
            default:
                return false;
        }
    };
    const getDataMap = (binding) => {
        const map = new DataMap(dataService.countries, "id", "name");
        switch (binding) {
            case "country":
                return map;
            default:
                return undefined;
        }
    };
    const getEditor = (binding) => {
        switch (binding) {
            case "products":
                return new ComboBox(document.createElement("div"), {
                    itemsSource: dataService.products,
                    selectedValuePath: "id",
                    displayMemberPath: "name",
                });
            default:
                return undefined;
        }
    };
    const getTemp = (binding) => {
        switch (binding) {
            case "button": {
                return CellMaker.makeButton({
                    text: "<b>${item.products}</b> Button",
                    click: (e, ctx) => {
                        alert("Button clicked: " + ctx.item.id);
                    },
                });
            }
        }
    };
    const getTemplate = (binding, cellCtx) => {
        switch (binding) {
            case "downloads": {
                return (<React.Fragment>
            {cellCtx.item.downloads > 10000 ? (<span className="high-val">{cellCtx.item[binding]}</span>) : (<span className="low-val">{cellCtx.item[binding]}</span>)}
          </React.Fragment>);
            }
        }
    };
    const saveLayout = () => {
        let grid = gridRef.current.control;
        let gridFilter = filterRef.current.control;
        var state = {
            columns: grid.columnLayout,
            filterDefinition: gridFilter.filterDefinition,
            sortDescriptions: grid.collectionView.sortDescriptions.map(function (sortDesc) {
                return { property: sortDesc.property, ascending: sortDesc.ascending };
            }),
        };
        localStorage["GridStateReact"] = JSON.stringify(state);
    };
    const restoreLayout = () => {
        let grid = gridRef.current.control;
        let gridFilter = filterRef.current.control;
        let layoutDef = localStorage["GridStateReact"];
        if (layoutDef) {
            var state = JSON.parse(layoutDef);
            //restore column layout
            let columnsArr = JSON.parse(state.columns).columns;
            setCols(columnsArr);
            const bindingMap = {};
            columnsArr.forEach((item, index) => {
                bindingMap[item.binding] = index;
            });
            grid.columns.sort((a, b) => {
                return bindingMap[a.binding] - bindingMap[b.binding];
            });
            // restore filter definitions
            setTimeout(() => {
                gridFilter.filterDefinition = state.filterDefinition;
            }); //delay to let columns render first properly
            // restore sort state
            var view = grid.collectionView;
            view.deferUpdate(function () {
                view.sortDescriptions.clear();
                for (var i = 0; i < state.sortDescriptions.length; i++) {
                    var sortDesc = state.sortDescriptions[i];
                    view.sortDescriptions.push(new SortDescription(sortDesc.property, sortDesc.ascending));
                }
            });
        }
    };
    return (<main className="container-fluid">
      <FlexGrid ref={gridRef} initialized={initGrid} itemsSource={data}>
        {cols.map((col) => (<FlexGridColumn key={col.binding} header={col.header} binding={col.binding} width={col.width} dataMap={getDataMap(col.binding)} editor={getEditor(col.binding)} cellTemplate={getTemp(col.binding)}>
            {hasTemplate(col.binding) ? (<FlexGridCellTemplate cellType="Cell" template={(cell) => getTemplate(col.binding, cell)}/>) : ("")}
          </FlexGridColumn>))}
        <FlexGridFilter ref={filterRef}/>
      </FlexGrid>
      <br />
      <button className="btn btn-default" onClick={saveLayout}>
        Save State
      </button>
      <button className="btn btn-default" onClick={restoreLayout}>
        Restore State
      </button>
    </main>);
};
const container = document.getElementById("app");
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
