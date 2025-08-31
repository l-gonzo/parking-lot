import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjMultiRow from '@mescius/wijmo.react.grid.multirow';
import * as wjGrid from '@mescius/wijmo.grid';
import * as wjCore from '@mescius/wijmo';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { data, layoutDefinition } from './data';
function App() {
    const [purchaseSlip, setPurchaseSlip] = useState(null);
    const initialized = useEvent((purchaseSlip) => {
        setPurchaseSlip(purchaseSlip);
        const cv = purchaseSlip.collectionView;
        purchaseSlip.columnFooters.rows.push(new wjGrid.Row());
        purchaseSlip.columnFooters.setCellData(0, 3, 'Summary');
        purchaseSlip.columnFooters.setCellData(0, 6, 'Amount Summary');
        updateSummary(purchaseSlip.collectionView, purchaseSlip);
        cv.collectionChanged.addHandler((sender, e) => {
            let quantity, unitCost;
            if (e.action === wjCore.NotifyCollectionChangedAction.Change && !!e.item) {
                quantity = +e.item.quantity;
                unitCost = +e.item.unitCost;
                if (!isNaN(quantity) && !isNaN(unitCost)) {
                    e.item.cost = quantity * unitCost;
                    e.item.price = e.item.cost * 1.35;
                    updateSummary(purchaseSlip.collectionView, purchaseSlip);
                }
            }
        });
    });
    const onExportXlsxClick = () => {
        if (purchaseSlip) {
            wjGridXlsx.FlexGridXlsxConverter.saveAsync(purchaseSlip, undefined, 'PurchaseSlip.xlsx');
        }
    };
    const onExportPdfClick = () => {
        let doc = new wjPdf.PdfDocument({
            header: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            footer: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            ended: function (sender, args) {
                wjPdf.saveBlob(args.blob, 'PurchaseSlip.pdf');
            }
        }), settings = {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#C0FFC0'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                }
            }
        };
        wjGridPdf.FlexGridPdfConverter.draw(purchaseSlip, doc, undefined, undefined, settings);
        doc.end();
    };
    const updateSummary = (cv, purchaseSlip) => {
        let qtySum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.items, 'quantity'), costSum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.items, 'cost'), priceSum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.items, 'price');
        purchaseSlip.columnFooters.setCellData(0, 4, qtySum);
        purchaseSlip.columnFooters.setCellData(0, 7, wjCore.Globalize.format(costSum, 'c2'));
        purchaseSlip.columnFooters.setCellData(0, 8, wjCore.Globalize.format(priceSum, 'c2'));
    };
    return (<div className="container-fluid">
      <wjMultiRow.MultiRow id="orderDetail" itemsSource={data} layoutDefinition={layoutDefinition} initialized={initialized}/>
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
