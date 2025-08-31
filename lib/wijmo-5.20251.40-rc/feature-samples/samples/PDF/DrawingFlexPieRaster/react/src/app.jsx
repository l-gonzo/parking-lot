import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as pdf from '@mescius/wijmo.pdf';
import * as chart from '@mescius/wijmo.chart';
import * as wjFlexPie from '@mescius/wijmo.react.chart';
import '@mescius/wijmo.chart.render';
import './app.css';
import { getExpenses } from './data';
function App() {
    const [data, setData] = useState((totals => [
        { name: 'Hotel', value: totals.hotel },
        { name: 'Transport', value: totals.transport },
        { name: 'Meal', value: totals.meal },
        { name: 'Fuel', value: totals.fuel },
        { name: 'Misc', value: totals.misc }
    ])(getExpenses().totals));
    const flexPieRef = useRef(null);
    const initializeFlexPie = useEvent((ctrl) => {
        flexPieRef.current = ctrl;
    });
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        flexPieRef.current.saveImageToDataUrl(chart.ImageFormat.Png, (url) => {
            doc.drawText('Total expenses by category:');
            doc.drawImage(url);
            doc.end();
        });
    };
    return (<div className="container-fluid">
      <wjFlexPie.FlexPie binding="value" bindingName="name" innerRadius={0.75} itemsSource={data} initialized={initializeFlexPie}>
        <wjFlexPie.FlexPieDataLabel content="{value:c1}" position="Inside"></wjFlexPie.FlexPieDataLabel>
      </wjFlexPie.FlexPie>
      {/* Export button */}
      <button className="btn btn-default" onClick={exportPDF}>Export</button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
