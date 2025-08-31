import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import * as wjFinanceAnalytics from '@mescius/wijmo.react.chart.finance.analytics';
import './app.css';
import { data, overlays } from './data';
function App() {
    const [selectedOverlay, setSelectedOverlay] = useState('bollinger');
    const [input, setInput] = useState({
        period: 20,
        multiplier: 2,
        size: 0.03
    });
    const [properties, setProperties] = useState({
        // Bollinger Bands
        bollingerPeriod: 20,
        bollingerMultiplier: 2,
        // Moving Average Envelopes
        envelopePeriod: 20,
        envelopeType: 'Simple',
        envelopeSize: 0.03
    });
    const theChartRef = useRef(null);
    const selectorChartRef = useRef(null);
    const selectorRef = useRef(null);
    const tooltip = '<b>Date:{date:MMM dd}</b><br/>' +
        '<table>' +
        '<tr><td>high</td><td>{high:c}</td><tr/>' +
        '<tr><td>low</td><td>{low:c}</td><tr/>' +
        '<tr><td>open</td><td>{open:c}</td><tr/>' +
        '<tr><td>close</td><td>{close:c}</td><tr/>' +
        '</table>';
    const overlayChanged = useEvent((combo) => {
        setSelectedOverlay(combo.selectedValue);
    });
    const typeChanged = useEvent((menu) => {
        setProperties(state => (Object.assign(Object.assign({}, state), { envelopeType: menu.selectedValue })));
    });
    const bpChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        setInput(state => (Object.assign(Object.assign({}, state), { period: input.value })));
        setProperties(state => (Object.assign(Object.assign({}, state), { bollingerPeriod: input.value })));
    });
    const bmChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        setInput(state => (Object.assign(Object.assign({}, state), { multiplier: input.value })));
        setProperties(state => (Object.assign(Object.assign({}, state), { bollingerMultiplier: input.value })));
    });
    const esChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        setInput(state => (Object.assign(Object.assign({}, state), { size: input.value })));
        setProperties(state => (Object.assign(Object.assign({}, state), { envelopeSize: input.value })));
    });
    const epChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        setInput(state => (Object.assign(Object.assign({}, state), { period: input.value })));
        setProperties(state => (Object.assign(Object.assign({}, state), { envelopePeriod: input.value })));
    });
    return (<div className="container-fluid">
      {/* Settings */}
      <div className="panel-group" id="settingsShort">
        <div className="panel panel-default">
          <div id="settingsBody" className="panel-collapse collapse in">
            <div className="panel-body">
              {/* Overlay Selector */}
              <ul className="list-inline">
                <li>
                  <label>Overlay</label>
                  <wjInput.ComboBox itemsSource={overlays} selectedValuePath="abbreviation" displayMemberPath="name" selectedValue={selectedOverlay} textChanged={overlayChanged}/>
                </li>
              </ul>

              {/* Bollinger Bands Properties */}
              {selectedOverlay === 'bollinger' ?
            <ul className="list-inline">
                  <li>
                    <label>Period</label>
                    <wjInput.InputNumber valueChanged={bpChanged} value={input.period} min={2} max={data.length > 0 ? data.length - 1 : properties.bollingerPeriod} step={1} format="n0"/>
                  </li>
                  <li>
                    <label>Multiplier</label>
                    <wjInput.InputNumber valueChanged={bmChanged} value={input.multiplier} min={1} max={100} step={1} format="n0"/>
                  </li>
                </ul> : null}

              {/* Envelope Properties */}
              {selectedOverlay === 'envelopes' ?
            <ul className="list-inline">
                  <li>
                    <label>Period</label>
                    <wjInput.InputNumber valueChanged={epChanged} value={input.period} min={2} max={data.length > 0 ? data.length - 1 : properties.envelopePeriod} step={1} format="n0"/>
                  </li>
                  <li>
                    <label>Size</label>
                    <wjInput.InputNumber valueChanged={esChanged} value={input.size} min={0} max={1} step={0.01} format="p0"/>
                  </li>
                  <li>
                    <wjInput.Menu header="Type" value={properties.envelopeType} itemClicked={typeChanged}>
                      <wjInput.MenuItem value="Simple">Simple</wjInput.MenuItem>
                      <wjInput.MenuItem value="Exponential">Exponential</wjInput.MenuItem>
                    </wjInput.Menu>
                  </li>
                </ul> : null}

            </div>
          </div>
        </div>
      </div>
      {/* overlays Chart */}
      <wjFinance.FinancialChart itemsSource={data} bindingX="date" tooltipContent={tooltip} chartType="Candlestick">
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjFinance.FinancialChartSeries binding="high,low,open,close" name="Box Inc"></wjFinance.FinancialChartSeries>
        <wjFinanceAnalytics.FlexChartBollingerBands binding="close" name="Bollinger Bands" period={properties.bollingerPeriod} multiplier={properties.bollingerMultiplier} visibility={selectedOverlay === 'bollinger' ? 'Visible' : 'Hidden'}></wjFinanceAnalytics.FlexChartBollingerBands>
        <wjFinanceAnalytics.FlexChartEnvelopes binding="close" name="Envelopes" period={properties.envelopePeriod} type={properties.envelopeType} size={properties.envelopeSize} visibility={selectedOverlay === 'envelopes' ? 'Visible' : 'Hidden'}></wjFinanceAnalytics.FlexChartEnvelopes>
      </wjFinance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
