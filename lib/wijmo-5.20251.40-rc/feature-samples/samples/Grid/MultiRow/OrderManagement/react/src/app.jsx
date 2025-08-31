import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjMultiRow from '@mescius/wijmo.react.grid.multirow';
import * as wjCore from '@mescius/wijmo';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { generateLayoutDef, getOrders } from './data';
const items = new wjCore.CollectionView(getOrders(20));
items.pageSize = 5;
function App() {
    const [layoutDefinition, setLayoutDefinition] = useState(generateLayoutDef());
    const [orderManagement, setOrderManagement] = useState(null);
    const [currentDescription, setCurrentDescription] = useState(null);
    const [cv, setCv] = useState(null);
    const initialized = useEvent((orderManagement) => {
        const cv = orderManagement.collectionView;
        setOrderManagement(orderManagement);
        setCv(cv);
        currentPageChanged(cv);
        cv.pageChanged.addHandler(() => {
            currentPageChanged(cv);
        });
        cv.collectionChanged.addHandler((sender, e) => {
            let unitPrice, quantity;
            if (e.action === wjCore.NotifyCollectionChangedAction.Change &&
                !!e.item) {
                unitPrice = +e.item.unitPrice;
                quantity = +e.item.quantity;
                if (!isNaN(unitPrice) && !isNaN(quantity)) {
                    e.item.amount = unitPrice * quantity;
                }
            }
        });
    });
    const currentPageChanged = (cv) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        let curr = wjCore.format("{current:n0} / {count:n0}", {
            current: cv.pageIndex + 1,
            count: cv.pageCount
        });
        setCurrentDescription(curr);
        if (cv.pageIndex === 0) {
            (_a = document.querySelector("#first")) === null || _a === void 0 ? void 0 : _a.setAttribute("disabled", "true");
            (_b = document.querySelector("#previous")) === null || _b === void 0 ? void 0 : _b.setAttribute("disabled", "true");
        }
        else {
            (_c = document.querySelector("#first")) === null || _c === void 0 ? void 0 : _c.removeAttribute("disabled");
            (_d = document.querySelector("#previous")) === null || _d === void 0 ? void 0 : _d.removeAttribute("disabled");
        }
        if (cv.pageIndex === cv.pageCount - 1) {
            (_e = document.querySelector("#last")) === null || _e === void 0 ? void 0 : _e.setAttribute("disabled", "true");
            (_f = document.querySelector("#next")) === null || _f === void 0 ? void 0 : _f.setAttribute("disabled", "true");
        }
        else {
            (_g = document.querySelector("#last")) === null || _g === void 0 ? void 0 : _g.removeAttribute("disabled");
            (_h = document.querySelector("#next")) === null || _h === void 0 ? void 0 : _h.removeAttribute("disabled");
        }
    };
    const onGotoPageClick = (command) => {
        if (command === "first") {
            cv.moveToFirstPage();
        }
        else if (command === "previous") {
            cv.moveToPreviousPage();
        }
        else if (command === "next") {
            cv.moveToNextPage();
        }
        else if (command === "last") {
            cv.moveToLastPage();
        }
    };
    const onExportXlsxClick = () => {
        wjGridXlsx.FlexGridXlsxConverter.saveAsync(orderManagement, undefined, "OrderManagement.xlsx");
    };
    const onExportPdfClick = () => {
        let doc = new wjPdf.PdfDocument({
            header: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]"
                }
            },
            footer: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]"
                }
            },
            ended: function (sender, args) {
                wjPdf.saveBlob(args.blob, "OrderManagement.pdf");
            }
        }), settings = {
            styles: {
                cellStyle: {
                    backgroundColor: "#ffffff",
                    borderColor: "#c6c6c6"
                },
                altCellStyle: {
                    backgroundColor: "#C0FFC0"
                },
                headerCellStyle: {
                    backgroundColor: "#eaeaea"
                }
            }
        };
        wjGridPdf.FlexGridPdfConverter.draw(orderManagement, doc, undefined, undefined, settings);
        doc.end();
    };
    return (<div className="container-fluid">
      <wjMultiRow.MultiRow itemsSource={items} layoutDefinition={layoutDefinition} initialized={initialized}/>
      <div className="pull-right btn-group">
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('first')} id="first">
          <span className="glyphicon glyphicon-fast-backward"/>
        </button>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('previous')} id="previous">
          <span className="glyphicon glyphicon-backward"/>
        </button>
        <button id="current" type="button" className="btn" disabled style={{ width: "100px" }} dangerouslySetInnerHTML={{ __html: currentDescription }}/>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('next')} id="next">
          <span className="glyphicon glyphicon-forward"></span>
        </button>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('last')} id="last">
          <span className="glyphicon glyphicon-fast-forward"></span>
        </button>
      </div>
      <div className="btn-group">
        <button className="btn btn-default" onClick={onExportXlsxClick}>
          Export to Excel
        </button>
        <button className="btn btn-default" onClick={onExportPdfClick}>
          Export to PDF
        </button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
