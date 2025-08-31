import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import * as wjFinanceAnalytics from '@mescius/wijmo.react.chart.finance.analytics';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data, indicators } from './data';
function App() {
    const [selectedIndicator, setSelectedIndicator] = useState('atr');
    const [properties, setProperties] = useState({
        // ATR, CCI, RSI, Williams %R
        atrPeriod: 14,
        cciPeriod: 20,
        rsiPeriod: 14,
        williamsRPeriod: 14,
        // MACD
        fastPeriod: 12,
        slowPeriod: 26,
        smoothingPeriod: 9,
        macdStyles: {
            macdLine: {
                stroke: '#bfa554'
            },
            signalLine: {
                stroke: '#bf8c54'
            }
        },
        // Fast Stochastic
        stochKPeriod: 14,
        stochDPeriod: 3,
        stochSmoothingPeriod: 1,
        stochStyles: {
            kLine: {
                stroke: '#eddd46'
            },
            dLine: {
                stroke: '#edb747'
            }
        }
    });
    const theChartRef = useRef(null);
    const iChartRef = useRef(null);
    const tooltip = '<b>Date:{date:MMM dd}</b><br/>' +
        '<table>' +
        '<tr><td>high</td><td>{high:c}</td><tr/>' +
        '<tr><td>low</td><td>{low:c}</td><tr/>' +
        '<tr><td>open</td><td>{open:c}</td><tr/>' +
        '<tr><td>close</td><td>{close:c}</td><tr/>' +
        '</table>';
    const initializeChart = useEvent((flex) => {
        flex.tooltip.content = tooltip;
        theChartRef.current = flex;
    });
    const initializeIChart = useEvent((flex) => {
        flex.tooltip.content = tooltip;
        iChartRef.current = flex;
    });
    const typeChanged = useEvent((combo) => {
        setSelectedIndicator(combo.selectedValue);
    });
    const chartRendered = useEvent(() => {
        if (iChartRef.current) {
            iChartRef.current.axisX.min = theChartRef.current.axisX.actualMin;
            iChartRef.current.axisX.max = theChartRef.current.axisX.actualMax;
        }
    });
    const fastPeriodChanged = useEvent((input) => {
        var props = properties, len, smoothing;
        if (data.length <= 0) {
            return;
        }
        len = data.length;
        smoothing = props.smoothingPeriod;
        props.fastPeriod = wjCore.clamp(input.value, 2, Math.abs(len - smoothing));
        setProperties(Object.assign({}, props));
    });
    const slowPeriodChanged = useEvent((input) => {
        var props = properties, len, smoothing;
        if (data.length <= 0) {
            return;
        }
        len = data.length;
        smoothing = props.smoothingPeriod;
        props.slowPeriod = wjCore.clamp(input.value, 2, Math.abs(len - smoothing));
        setProperties(Object.assign({}, props));
    });
    const smoothingPeriodChanged = useEvent((input) => {
        var props = properties, len, max;
        if (data.length <= 0) {
            return;
        }
        len = data.length;
        max = Math.max(props.fastPeriod, props.slowPeriod);
        props.smoothingPeriod = wjCore.clamp(input.value, 2, Math.abs(len - max));
        setProperties(Object.assign({}, props));
    });
    const stochKPeriodChanged = useEvent((input) => {
        var props = properties, len, max;
        if (data.length <= 0) {
            return;
        }
        len = data.length;
        max = Math.abs(len - props.stochDPeriod);
        if (props.stochSmoothingPeriod > 1) {
            max -= props.stochSmoothingPeriod;
        }
        props.stochKPeriod = wjCore.clamp(input.value, 2, max);
        setProperties(Object.assign({}, props));
    });
    const stochDPeriodChanged = useEvent((input) => {
        var props = properties, len, max;
        if (data.length <= 0) {
            return;
        }
        len = data.length;
        max = Math.abs(len - props.stochKPeriod);
        if (props.stochSmoothingPeriod > 1) {
            max -= props.stochSmoothingPeriod;
        }
        props.stochDPeriod = wjCore.clamp(input.value, 2, max);
        setProperties(Object.assign({}, props));
    });
    const stochSmoothingPeriodChanged = useEvent((input) => {
        var props = properties, len, max;
        if (data.length <= 0 || input.value <= 1) {
            return;
        }
        len = data.length;
        max = Math.abs(len - props.stochKPeriod - props.stochDPeriod);
        max = max || 1;
        props.stochSmoothingPeriod = wjCore.clamp(input.value, 1, max);
        setProperties(Object.assign({}, props));
    });
    const atrPeriodChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        properties.atrPeriod = input.value;
        setProperties(Object.assign({}, properties));
    });
    const rsiPeriodChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        properties.rsiPeriod = input.value;
        setProperties(Object.assign({}, properties));
    });
    const cciPeriodChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        properties.cciPeriod = input.value;
        setProperties(Object.assign({}, properties));
    });
    const wrPeriodChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        properties.williamsRPeriod = input.value;
        setProperties(Object.assign({}, properties));
    });
    return (<div className="container-fluid">
      <div id="settingsBody" className="panel-collapse collapse in">
        <div className="panel-body">
          <ul className="list-inline">
            <li>
              <label>Indicator Type</label>
              <wjInput.ComboBox itemsSource={indicators} textChanged={typeChanged} selectedValuePath="abbreviation" displayMemberPath="name" selectedValue={selectedIndicator}>
              </wjInput.ComboBox>
            </li>
          </ul>

          {selectedIndicator === 'atr'
            ? <ul className="list-inline">
                <li>
                  <label>Period</label>
                  <wjInput.InputNumber valueChanged={atrPeriodChanged} value={properties.atrPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.atrPeriod} step={1} format="n0">
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}

          {selectedIndicator === 'rsi'
            ? <ul className="list-inline">
                <li>
                  <label>Period</label>
                  <wjInput.InputNumber valueChanged={rsiPeriodChanged} value={properties.rsiPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.rsiPeriod} step={1} format="n0">
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}

          {selectedIndicator === 'cci'
            ? <ul className="list-inline">
                <li>
                  <label>Period</label>
                  <wjInput.InputNumber valueChanged={cciPeriodChanged} value={properties.cciPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.cciPeriod} step={1} format="n0">
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}

          {selectedIndicator === 'williamsR'
            ? <ul className="list-inline">
                <li>
                  <label>Period</label>
                  <wjInput.InputNumber valueChanged={wrPeriodChanged} value={properties.williamsRPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.williamsRPeriod} step={1} format="n0">
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}

          {selectedIndicator === 'macd'
            ? <ul className="list-inline">
                <li>
                  <label>Fast Period</label>
                  <wjInput.InputNumber value={properties.fastPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.fastPeriod} step={1} format="n0" valueChanged={fastPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
                <li>
                  <label>Slow Period</label>
                  <wjInput.InputNumber value={properties.slowPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.slowPeriod} step={1} format="n0" valueChanged={slowPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
                <li>
                  <label>Signal Smoothing Period</label>
                  <wjInput.InputNumber value={properties.smoothingPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.smoothingPeriod} step={1} format="n0" valueChanged={smoothingPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}

          {selectedIndicator === 'stoch'
            ? <ul className="list-inline">
                <li>
                  <label>K Period</label>
                  <wjInput.InputNumber value={properties.stochKPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.stochKPeriod} step={1} format="n0" valueChanged={stochKPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
                <li>
                  <label>D Period</label>
                  <wjInput.InputNumber value={properties.stochDPeriod} min={2} max={data.length > 0 ? data.length - 1 : properties.stochDPeriod} step={1} format="n0" valueChanged={stochDPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
                <li>
                  <label>Smoothing Period</label>
                  <wjInput.InputNumber value={properties.stochSmoothingPeriod} min={1} max={data.length > 0 ? data.length - 1 : properties.stochSmoothingPeriod} step={1} format="n0" valueChanged={stochSmoothingPeriodChanged}>
                  </wjInput.InputNumber>
                </li>
              </ul>
            : null}
        </div>
      </div>

      <wjFinance.FinancialChart itemsSource={data} bindingX="date" initialized={initializeChart}>
        <wjFinance.FinancialChartSeries binding="close" name="Box Inc"></wjFinance.FinancialChartSeries>
        <wjChart.FlexChartLegend position="Top"/>
        <wjChart.FlexChartAxis wjProperty="axisX" labelAngle={0} axisLine={true}/>
      </wjFinance.FinancialChart>
      <wjFinance.FinancialChart itemsSource={data} style={{ height: '200px' }} bindingX="date" rendered={chartRendered} initialized={initializeIChart}>
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjChart.FlexChartAxis wjProperty="axisX" labelAngle={0} axisLine={true}/>
        <wjFinanceAnalytics.FlexChartAtr binding="high,low,open,close" name="ATR" period={properties.atrPeriod} visibility={selectedIndicator === 'atr' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartAtr>
        <wjFinanceAnalytics.FlexChartRsi binding="close" name="RSI" period={properties.rsiPeriod} visibility={selectedIndicator === 'rsi' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartRsi>
        <wjFinanceAnalytics.FlexChartCci binding="high,low,open,close" name="CCI" period={properties.cciPeriod} visibility={selectedIndicator === 'cci' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartCci>
        <wjFinanceAnalytics.FlexChartWilliamsR binding="high,low,open,close" name="Williams %R" period={properties.williamsRPeriod} visibility={selectedIndicator === 'williamsR' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartWilliamsR>
        <wjFinanceAnalytics.FlexChartMacd binding="close" name="MACD,Signal" styles={properties.macdStyles} fastPeriod={properties.fastPeriod} slowPeriod={properties.slowPeriod} smoothingPeriod={properties.smoothingPeriod} visibility={selectedIndicator === 'macd' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartMacd>
        <wjFinanceAnalytics.FlexChartMacdHistogram binding="close" name="MACD Histogram" fastPeriod={properties.fastPeriod} slowPeriod={properties.slowPeriod} smoothingPeriod={properties.smoothingPeriod} visibility={selectedIndicator === 'macd' ? 'Visible' : 'Hidden'}>
        </wjFinanceAnalytics.FlexChartMacdHistogram>
        <wjFinanceAnalytics.FlexChartStochastic binding="high,low,open,close" name="%K,%D" kPeriod={properties.stochKPeriod} dPeriod={properties.stochDPeriod} smoothingPeriod={properties.stochSmoothingPeriod} visibility={selectedIndicator === 'stoch' ? 'Visible' : 'Hidden'} styles={properties.stochStyles}>
        </wjFinanceAnalytics.FlexChartStochastic>
      </wjFinance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
