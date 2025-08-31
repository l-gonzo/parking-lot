import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { data } from './data';
function App() {
    const [showErrors, setShowErrors] = useState(true);
    const flexGridRef = useRef(null);
    const initializeGrid = useEvent((ctl) => {
        flexGridRef.current = ctl;
    });
    const showErrorChanged = () => {
        setShowErrors(!showErrors);
    };
    const exportPDF = () => {
        gridPdf.FlexGridPdfConverter.export(flexGridRef.current, 'FlexGrid.pdf', {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#f9f9f9'
                },
                groupCellStyle: {
                    backgroundColor: '#dddddd'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                },
                errorCellStyle: {
                    backgroundColor: 'rgba(255, 0, 0, 0.3)'
                }
            }
        });
    };
    return (<main className="container-fluid">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              FlexGrid Settings
            </h4>
          </div>
          <div className="panel-body">
            <div className="form-check">
              <label className="form-check-label">
                Show Errors
                <input id="cbShowErrors" type="checkbox" checked={showErrors} onChange={showErrorChanged}/>
              </label>
            </div>
          </div>
        </div>
      </div>
      <button className="btn btn-default" onClick={exportPDF}>Export</button>
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} selectionMode="ListBox" headersVisibility="All" showErrors={showErrors} itemsSource={data} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="ID" binding="id"/>
        <wjcGrid.FlexGridColumn header="Country" binding="country"/>
        <wjcGrid.FlexGridColumn header="Product" binding="product"/>
        <wjcGrid.FlexGridColumn header="Amount" binding="amount" format="c"/>
        <wjcGrid.FlexGridColumn header="Active" binding="active"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
