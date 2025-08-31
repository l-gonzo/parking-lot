import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjCore from '@mescius/wijmo';
import * as wjFilter from '@mescius/wijmo.grid.filter';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjXlsx from '@mescius/wijmo.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { generateSlipData, generateLayoutDef } from './data';
let data = generateSlipData(50);
function App() {
    const [state, setState] = useState({
        data,
        items: new wjCore.CollectionView(data.items, { pageSize: 5 }),
        layoutDefinition: generateLayoutDef(),
        minDate: new Date(data.date.getFullYear(), 0, 1),
        maxDate: new Date(data.date.getFullYear(), 11, 31),
        transferSlip: {
            rowHeaders: {}
        },
        cv: {},
        slipNo: data.slipNo,
        settlement: data.settlement,
        debtorSum: '',
        creditorSum: '',
        balance: '',
        currentDescription: ''
    });
    const initSlip = useEvent((slip) => {
        const transferSlip = slip;
        const cv = transferSlip.collectionView;
        const filter = new wjFilter.FlexGridFilter(slip);
        transferSlip.rowHeaders.columns.clear();
        updateSummary(cv);
        currentPageChanged(cv);
        transferSlip.cellEditEnded.addHandler(() => {
            updateSummary(cv);
        });
        cv.pageChanged.addHandler(() => {
            updateSummary(cv);
            currentPageChanged(cv);
        });
        cv.collectionChanged.addHandler((sender, e) => {
            let debtorAmt, creditorAmt;
            if (e.action === wjCore.NotifyCollectionChangedAction.Change && !!e.item) {
                debtorAmt = +e.item.debtorAmt;
                creditorAmt = +e.item.creditorAmt;
                if (!isNaN(debtorAmt)) {
                    e.item.debtorTax = e.item.debtorAmt * 0.09;
                }
                if (!isNaN(creditorAmt)) {
                    e.item.creditorTax = e.item.creditorAmt * 0.09;
                }
            }
        });
        state.cv = cv;
        state.transferSlip = transferSlip;
        setState(Object.assign({}, state));
    });
    const onGotoPageClick = (command) => {
        let cv = state.cv;
        if (command === 'first') {
            cv.moveToFirstPage();
        }
        else if (command === 'previous') {
            cv.moveToPreviousPage();
        }
        else if (command === 'next') {
            cv.moveToNextPage();
        }
        else if (command === 'last') {
            cv.moveToLastPage();
        }
    };
    const onExportXlsxClick = () => {
        let workbook = wjGridXlsx.FlexGridXlsxConverter.save(state.transferSlip);
        let workbookRow = new wjXlsx.WorkbookRow();
        let workbookFill = new wjXlsx.WorkbookFill();
        workbookFill.color = '#8080FF';
        let workbookFont = new wjXlsx.WorkbookFont();
        workbookFont.bold = true;
        let workbookStyle = new wjXlsx.WorkbookStyle();
        workbookStyle.fill = workbookFill;
        workbookStyle.font = workbookFont;
        workbookStyle.hAlign = wjXlsx.HAlign.Center;
        let workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Date';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.data.date;
        let dateCellStyle = new wjXlsx.WorkbookStyle();
        dateCellStyle.format = 'MM/dd/yyyy';
        workbookCell.style = dateCellStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Slip No';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.data.slipNo;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Settlement';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.data.settlement;
        workbookRow.cells.push(workbookCell);
        workbook.sheets[0].rows.splice(0, 0, workbookRow);
        workbook.sheets[0].frozenPane.rows = 3;
        workbookRow = new wjXlsx.WorkbookRow();
        workbookFill = new wjXlsx.WorkbookFill();
        workbookFill.color = '#99B4D1';
        workbookStyle = new wjXlsx.WorkbookStyle();
        workbookStyle.fill = workbookFill;
        workbookStyle.hAlign = wjXlsx.HAlign.Center;
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Debtor Sum';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.debtorSum;
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Creditor Sum';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.creditorSum;
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = 'Balance';
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbookCell = new wjXlsx.WorkbookCell();
        workbookCell.value = state.balance;
        workbookCell.style = workbookStyle;
        workbookRow.cells.push(workbookCell);
        workbook.sheets[0].rows.push(workbookRow);
        workbook.saveAsync('TransferSlip.xlsx');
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
                wjPdf.saveBlob(args.blob, 'TransferSlip.pdf');
            }
        }), settings = {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#f9f9f9'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                }
            }
        }, font, drawTextSetting, thinPen = new wjPdf.PdfPen('#000000', 0.5);
        // Draw header of the transfer slip.
        doc.paths
            .rect(0.5, 0.5, 50, 21)
            .fill('#8080FF')
            .moveTo(0, 0).lineTo(334, 0)
            .moveTo(334, 0).lineTo(334, 22)
            .moveTo(0, 22).lineTo(334, 22)
            .moveTo(0, 0).lineTo(0, 22).stroke(thinPen);
        doc.drawText('Date', 3.5, 5.5, drawTextSetting);
        doc.drawText(wjCore.Globalize.format(state.data.date, 'd'), 53.5, 5.5, drawTextSetting);
        doc.paths
            .rect(130.5, 0.5, 50, 21)
            .fill('#8080FF');
        doc.drawText('Slip No', 133.5, 5.5, drawTextSetting);
        doc.drawText(state.data.slipNo, 183.5, 5.5, drawTextSetting);
        doc.paths
            .rect(230.5, 0.5, 50, 21)
            .fill('#8080FF');
        doc.drawText('Settlement', 233.5, 5.5, drawTextSetting);
        doc.drawText(state.data.settlement, 283.5, 5.5, drawTextSetting);
        doc.moveDown();
        // Draw the body of the transfer slip.
        wjGridPdf.FlexGridPdfConverter.draw(state.transferSlip, doc, undefined, undefined, settings);
        // Draw the footer of the transfer slip.
        doc.paths
            .rect(0.5, 274.5, 380, 21)
            .fill('#99B4D1')
            .moveTo(0, 274).lineTo(381, 274)
            .moveTo(381, 274).lineTo(381, 296)
            .moveTo(0, 296).lineTo(381, 296)
            .moveTo(0, 274).lineTo(0, 296)
            .moveTo(60, 274).lineTo(60, 296)
            .moveTo(120, 274).lineTo(120, 296)
            .moveTo(180, 274).lineTo(180, 296)
            .moveTo(240, 274).lineTo(240, 296)
            .moveTo(320, 274).lineTo(320, 296).stroke(thinPen);
        doc.drawText('Debtor Sum', 3.5, 279.5, drawTextSetting);
        doc.drawText(state.debtorSum, 63.5, 279.5, drawTextSetting);
        doc.drawText('Creditor Sum', 123.5, 279.5, drawTextSetting);
        doc.drawText(state.creditorSum, 183.5, 279.5, drawTextSetting);
        doc.drawText('Balance', 243.5, 279.5, drawTextSetting);
        doc.drawText(state.balance, 323.5, 279.5, drawTextSetting);
        doc.end();
    };
    const updateSummary = useEvent((cv) => {
        let debtor = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.items, 'debtorAmt'), creditor = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.items, 'creditorAmt');
        state.debtorSum = wjCore.Globalize.format(debtor, 'c'),
            state.creditorSum = wjCore.Globalize.format(creditor, 'c'),
            state.balance = wjCore.Globalize.format(debtor - creditor, 'c');
        setState(Object.assign({}, state));
    });
    const currentPageChanged = (cv) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        let curr = wjCore.format('{current:n0} / {count:n0}', {
            current: cv.pageIndex + 1,
            count: cv.pageCount
        });
        state.currentDescription = curr;
        setState(Object.assign({}, state));
        if (cv.pageIndex === 0) {
            (_a = document.querySelector('#first')) === null || _a === void 0 ? void 0 : _a.setAttribute('disabled', 'true');
            (_b = document.querySelector('#previous')) === null || _b === void 0 ? void 0 : _b.setAttribute('disabled', 'true');
        }
        else {
            (_c = document.querySelector('#first')) === null || _c === void 0 ? void 0 : _c.removeAttribute('disabled');
            (_d = document.querySelector('#previous')) === null || _d === void 0 ? void 0 : _d.removeAttribute('disabled');
        }
        if (cv.pageIndex === cv.pageCount - 1) {
            (_e = document.querySelector('#last')) === null || _e === void 0 ? void 0 : _e.setAttribute('disabled', 'true');
            (_f = document.querySelector('#next')) === null || _f === void 0 ? void 0 : _f.setAttribute('disabled', 'true');
        }
        else {
            (_g = document.querySelector('#last')) === null || _g === void 0 ? void 0 : _g.removeAttribute('disabled');
            (_h = document.querySelector('#next')) === null || _h === void 0 ? void 0 : _h.removeAttribute('disabled');
        }
    };
    return (<div className="container-fluid">
      <div className="row show-grid">
        <div className="col-md-1 grid-title">Date</div>
        <div className="col-md-2">
          <wjInput.InputDate format="d" value={state.data.date} min={state.minDate} max={state.maxDate}/>
        </div>
        <div className="col-md-2 grid-title">Slip No
        </div>
        <div className="col-md-2">
          <input defaultValue={state.slipNo} type="text" className="form-control"/>
        </div>
        <div className="col-md-2 grid-title">Settlement</div>
        <div className="col-md-2">
          <input defaultValue={state.settlement} type="text" className="form-control"/>
        </div>
      </div>
      <wjGrid.MultiRow itemsSource={state.items} layoutDefinition={state.layoutDefinition} initialized={initSlip}/>
      <div className="row show-grid">
        <div style={{ width: "125px" }} className="summary-cell">Debtor Sum</div>
        <div style={{ width: "125px" }} className="summary-cell">
          <span dangerouslySetInnerHTML={{ __html: state.debtorSum }}></span>
        </div>
        <div style={{ width: "125px" }} className="summary-cell">Creditor Sum</div>
        <div style={{ width: "125px" }} className="summary-cell">
          <span dangerouslySetInnerHTML={{ __html: state.creditorSum }}></span>
        </div>
        <div style={{ width: "110px" }} className="summary-cell">Balance</div>
        <div style={{ width: "100px" }} className="summary-cell">
          <span dangerouslySetInnerHTML={{ __html: state.balance }}></span>
        </div>
      </div>
      <div className="pull-right btn-group">
        <button className="btn btn-default" onClick={e => onGotoPageClick('first')} id="first">
          <span className="glyphicon glyphicon-fast-backward"></span>
        </button>
        <button className="btn btn-default" onClick={e => onGotoPageClick('previous')} id="previous">
          <span className="glyphicon glyphicon-backward"></span>
        </button>
        <button id="current" type="button" className="btn" disabled style={{ width: "100px" }} dangerouslySetInnerHTML={{ __html: state.currentDescription }}>
        </button>
        <button className="btn btn-default" onClick={e => onGotoPageClick('next')} id="next">
          <span className="glyphicon glyphicon-forward"></span>
        </button>
        <button className="btn btn-default" onClick={e => onGotoPageClick('last')} id="last">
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
