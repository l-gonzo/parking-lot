import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
//cultures
import "@mescius/wijmo.cultures/wijmo.culture.en";
import "@mescius/wijmo.cultures/wijmo.culture.en-GB";
import "@mescius/wijmo.cultures/wijmo.culture.es";
import "@mescius/wijmo.cultures/wijmo.culture.de";
import "@mescius/wijmo.cultures/wijmo.culture.it";
import "@mescius/wijmo.cultures/wijmo.culture.fr";
import "@mescius/wijmo.cultures/wijmo.culture.pt";
import "@mescius/wijmo.cultures/wijmo.culture.ru";
import "@mescius/wijmo.cultures/wijmo.culture.ja";
import "@mescius/wijmo.cultures/wijmo.culture.ko";
import "@mescius/wijmo.cultures/wijmo.culture.zh";
import './app.css';
const dateSamples = [
    { format: 'd', description: 'Short Date Pattern' },
    { format: 'D', description: 'Long Date Pattern' },
    { format: 'f', description: 'Full Date/Time Pattern (short time)' },
    { format: 'F', description: 'Full Date/Time Pattern (long time)' },
    { format: 't', description: 'Short Time Pattern' },
    { format: 'T', description: 'Long Time Pattern' },
    { format: "'Q'Q yyyy", description: 'Quarter/Year' },
    { format: 'MMMM dd, yyyy', description: 'Custom format' }
];
const numberSamples = [
    { specifier: 'n*', description: 'Number' },
    { specifier: 'n*,', description: 'Number (thousands)' },
    { specifier: 'n*,,', description: 'Number (millions)' },
    { specifier: 'f*', description: 'Fixed-point' },
    { specifier: 'g*', description: 'General (no trailing zeros)' },
    { specifier: 'd*', description: 'Decimal (integers)' },
    { specifier: 'x*', description: 'Hexadecimal (integers)' },
    { specifier: 'c*', description: 'Currency' },
    {
        specifier: 'c*€',
        description: 'Currency (explicit currency symbol)'
    },
    { specifier: 'c* ', description: 'Currency (no currency symbol)' },
    { specifier: 'p*', description: 'Percent' }
];
wijmo.changeCulture("en");
function App() {
    const [count, setCount] = useState(0);
    const [numValue, setNumValue] = useState(1234.5678);
    const [precision, setPrecision] = useState(2);
    const [selectedValue, setSelectedValue] = useState('en');
    const forceUpdate = () => setCount(count + 1);
    const formatDate = (format) => {
        return wijmo.Globalize.format(new Date(), format);
    };
    const formatNumber = (specifier) => {
        let format = specifier.replace('*', precision.toString());
        return wijmo.Globalize.format(numValue, format);
    };
    const selectedCultureChanged = useEvent((sender) => {
        if (sender.selectedValue) {
            setSelectedValue(sender.selectedValue);
            wijmo.changeCulture(sender.selectedValue)
                .then(() => forceUpdate());
        }
    });
    const numberValueChanged = useEvent((sender) => {
        setNumValue(sender.value || numValue);
    });
    const precisionValueChanged = useEvent((sender) => {
        setPrecision(sender.value || precision);
    });
    return (<div className="container-fluid">
      <wjInput.Menu header='Culture' value={selectedValue} itemClicked={selectedCultureChanged}>
        <wjInput.MenuItem value="en">English (US)</wjInput.MenuItem>
        <wjInput.MenuItem value="en-GB">English (UK)</wjInput.MenuItem>
        <wjInput.MenuItem value="es">Spanish</wjInput.MenuItem>
        <wjInput.MenuItem value="de">German</wjInput.MenuItem>
        <wjInput.MenuItem value="it">Italian</wjInput.MenuItem>
        <wjInput.MenuItem value="fr">French</wjInput.MenuItem>
        <wjInput.MenuItem value="pt">Portuguese</wjInput.MenuItem>
        <wjInput.MenuItem value="ru">Russian</wjInput.MenuItem>
        <wjInput.MenuItem value="ja">Japanese</wjInput.MenuItem>
        <wjInput.MenuItem value="ko">Korean</wjInput.MenuItem>
        <wjInput.MenuItem value="zh-CN">Chinese</wjInput.MenuItem>
      </wjInput.Menu>
      <div className="panel panel-default">
        <div className="panel-heading">
          <h4 className="panel-title">Dates</h4>
        </div>
        <div className="panel-body">
          <table className="table table-condensed">
            <thead>
              <tr>
                <th>format</th>
                <th>description</th>
                <th>result</th>
              </tr>
            </thead>
            <tbody>
              {dateSamples.map((item, index) => {
            return <tr key={index}>
                  <td>
                    <b>{item.format}</b>
                  </td>
                  <td>{item.description}</td>
                  <td>{formatDate(item.format)}</td>
                </tr>;
        })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="panel panel-default">
        <div className="panel-heading">
          <h4 className="panel-title">Numbers</h4>
        </div>
        <div className="panel-body input-numbers">
          <div className="form-group">
            <label htmlFor="theValue">Value</label>
            <wjInput.InputNumber id="theValue" value={numValue} step={1} valueChanged={numberValueChanged}>
            </wjInput.InputNumber>
          </div>
          <div className="form-group">
            <label htmlFor="thePrecision">Precision</label>
            <wjInput.InputNumber id="thePrecision" step={1} min={0} max={10} value={precision} valueChanged={precisionValueChanged}>
            </wjInput.InputNumber>
          </div>
        </div>
        <div className="panel-body">
          <table className="table table-condensed">
            <thead>
              <tr>
                <th>specifier</th>
                <th>description</th>
                <th className="text-right">result</th>
              </tr>
            </thead>
            <tbody>
              {numberSamples.map((item, index) => (<tr key={index}>
                  <td>
                    <b>{item.specifier}</b>
                  </td>
                  <td>{item.description}</td>
                  <td className="text-right">{formatNumber(item.specifier)}</td>
                </tr>))}
            </tbody>
          </table>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
