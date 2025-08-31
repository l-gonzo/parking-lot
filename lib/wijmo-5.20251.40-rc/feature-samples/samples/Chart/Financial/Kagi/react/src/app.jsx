import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import { data } from './data';
function App() {
    const [options, setOptions] = useState({
        kagi: {
            reversalAmount: 1,
            rangeMode: 'Fixed',
            fields: 'Close'
        }
    });
    const [input, setInput] = useState({
        format: "n0",
        max: 1,
        min: 0,
        step: 1
    });
    const [rangeModeText, setRangeModeText] = useState('Fixed');
    const [fieldsText, setFieldsText] = useState('Close');
    const [style, setStyle] = useState({
        stroke: 'rgb(136, 189, 230)'
    });
    const [altStyle, setAltStyle] = useState({
        stroke: 'rgb(136, 189, 230)'
    });
    const theChartRef = useRef(null);
    const serRef = useRef(null);
    const inputNumberRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        serRef.current = flex.series[0];
    });
    const initlizeInput = useEvent((flex) => {
        inputNumberRef.current = flex;
    });
    const rmClick = useEvent((menu) => {
        if (menu.selectedItem) {
            let selectedValue = menu.selectedValue;
            var reversalInput = inputNumberRef.current;
            if (selectedValue === 'Percentage') {
                setRangeModeText(menu.selectedItem.text);
                setOptions({
                    kagi: {
                        rangeMode: selectedValue,
                        reversalAmount: wjCore.clamp(reversalInput.value, 0, .05),
                        fields: options.kagi.fields
                    }
                });
                setInput({
                    format: 'p0',
                    min: 0,
                    max: 1,
                    step: 0.05
                });
            }
            else if (selectedValue === 'ATR') {
                setRangeModeText(menu.selectedItem.text);
                setOptions({
                    kagi: {
                        rangeMode: selectedValue,
                        reversalAmount: wjCore.clamp(reversalInput.value, 14, data.length - 2),
                        fields: options.kagi.fields
                    }
                });
                setInput({
                    format: 'n0',
                    min: 2,
                    max: data.length - 2,
                    step: 1
                });
            }
            else {
                setRangeModeText(menu.selectedItem.text);
                setOptions({
                    kagi: {
                        rangeMode: selectedValue,
                        reversalAmount: 1,
                        fields: options.kagi.fields
                    }
                });
                setInput({
                    format: 'n0',
                    min: 1,
                    max: null,
                    step: 1
                });
            }
        }
        optionChanged();
    });
    const fieldsClick = useEvent((menu) => {
        if (menu.selectedItem) {
            setFieldsText(menu.selectedValue);
            setOptions({
                kagi: {
                    rangeMode: options.kagi.rangeMode,
                    reversalAmount: options.kagi.reversalAmount,
                    fields: menu.selectedValue
                }
            });
        }
        optionChanged();
    });
    const tooltip = useEvent((ht) => {
        var date = ht.item && ht.item.date ? ht.item.date : null, content = '';
        //
        if (wjCore.isDate(date)) {
            date = wjCore.Globalize.formatDate(date, 'MM/dd/yy');
        }
        if (ht && ht.item) {
            content =
                '<b>' + ht.name + '</b><br/>' +
                    'Date: ' + date + '<br/>' +
                    'Open: ' + wjCore.Globalize.format(ht.item.open, 'n2') + '<br/>' +
                    'High: ' + wjCore.Globalize.format(ht.item.high, 'n2') + '<br/>' +
                    'Low: ' + wjCore.Globalize.format(ht.item.low, 'n2') + '<br/>' +
                    'Close: ' + wjCore.Globalize.format(ht.item.close, 'n2') + '<br/>' +
                    'Volume: ' + wjCore.Globalize.format(ht.item.volume, 'n0');
        }
        return content;
    });
    const strokeOptionChanged = useEvent((input) => {
        setStyle({
            stroke: input.value
        });
        serRef.current.style.stroke = input.value;
        optionChanged();
    });
    const altStrokeOptionChanged = useEvent((input) => {
        setAltStyle({
            stroke: input.value
        });
        optionChanged();
    });
    const optionChanged = useEvent(() => {
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const reversalAmountChanged = useEvent((input) => {
        if (input.value < input.min || (input.max && input.value > input.max)) {
            return;
        }
        setOptions({
            kagi: {
                rangeMode: options.kagi.rangeMode,
                reversalAmount: input.value,
                fields: options.kagi.fields
            }
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    return (<div className="container-fluid">
      {/* Settings */}
      <div className="panel-group" id="settings">
        <div className="panel panel-default">
          <div id="settingsBody" className="panel-collapse collapse in">
            <div className="panel-body">
              <ul className="list-inline">
                <li>
                  <label>Reversal Amount</label>
                  <wjInput.InputNumber value={options.kagi.reversalAmount} min={input.min} step={input.step} format={input.format} valueChanged={reversalAmountChanged} initialized={initlizeInput}/>
                </li>
                <li>
                  <wjInput.Menu header="Range Mode" value={options.kagi.rangeMode} itemClicked={rmClick}>
                    <wjInput.MenuItem value="Fixed">Fixed</wjInput.MenuItem>
                    <wjInput.MenuItem value="ATR">Average True Range</wjInput.MenuItem>
                    <wjInput.MenuItem value="Percentage">Percentage</wjInput.MenuItem>
                  </wjInput.Menu>
                </li>
                <li>
                  <wjInput.Menu header="Data Fields" value={options.kagi.fields} itemClicked={fieldsClick}>
                    <wjInput.MenuItem value="High">High</wjInput.MenuItem>
                    <wjInput.MenuItem value="Low">Low</wjInput.MenuItem>
                    <wjInput.MenuItem value="Open">Open</wjInput.MenuItem>
                    <wjInput.MenuItem value="Close">Close</wjInput.MenuItem>
                    <wjInput.MenuItem value="HighLow">High/Low</wjInput.MenuItem>
                    <wjInput.MenuItem value="HL2">HL Avg.</wjInput.MenuItem>
                    <wjInput.MenuItem value="HLC3">HLC Avg.</wjInput.MenuItem>
                    <wjInput.MenuItem value="HLOC4">HLOC Avg.</wjInput.MenuItem>
                  </wjInput.Menu>
                </li>
              </ul>
              <ul className="list-inline">
                <li>
                  <label>Stroke</label>
                  <wjInput.InputColor value={style.stroke} valueChanged={strokeOptionChanged}></wjInput.InputColor>
                </li>
                <li>
                  <label>Alt. Stroke</label>
                  <wjInput.InputColor value={altStyle.stroke} valueChanged={altStrokeOptionChanged}></wjInput.InputColor>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* FinancialChart */}
      <wjFinance.FinancialChart initialized={initializeChart} itemsSource={data} bindingX="date" chartType="Kagi" tooltipContent={tooltip} options={options}>
        <wjFinance.FinancialChartSeries binding="high,low,open,close" name="Facebook" style={style} altStyle={altStyle}></wjFinance.FinancialChartSeries>
        <wjChart.FlexChartLegend position="None"/>
      </wjFinance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
