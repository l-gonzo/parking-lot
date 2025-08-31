import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import './app.css';
import { getData } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [rmData, setRmData] = useState([{ text: 'Fixed', parm: 'Fixed' }, { text: 'Average True Range', parm: 'ATR' }]);
    const [fieldsData, setFieldsData] = useState([{ text: 'High', parm: 'High' }, { text: 'Low', parm: 'Low' }, { text: 'Open', parm: 'Open' }, { text: 'Close', parm: 'Close' }, { text: 'HL AVG.', parm: 'HL2' }, { text: 'HLC Avg.', parm: 'HLC3' }, { text: 'HLOC Avg.', parm: 'HLOC4' }]);
    const [rangeModeText, setRangeModeText] = useState('Fixed');
    const [fieldsText, setFieldsText] = useState('Close');
    const [options, setOptions] = useState({
        renko: {
            boxSize: 2,
            rangeMode: 'Fixed',
            fields: 'Close'
        }
    });
    const [style, setStyle] = useState({
        stroke: 'rgb(136, 189, 230)',
        fill: 'rgba(136, 189, 230, 0.701961)'
    });
    const [altStyle, setAltStyle] = useState({
        stroke: 'rgb(136, 189, 230)',
        fill: 'transparent'
    });
    const theChartRef = useRef(null);
    const serRef = useRef(null);
    const inputNumberRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        serRef.current = flex.series[0];
    });
    const initializeInput = useEvent((input) => {
        inputNumberRef.current = input;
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
    const strokeChanged = useEvent((input) => {
        setStyle({
            stroke: input.value,
            fill: style.fill
        });
        serRef.current.style.stroke = input.value;
        optionChanged();
    });
    const altStrokeChanged = useEvent((input) => {
        setAltStyle({
            stroke: input.value,
            fill: altStyle.fill
        });
        serRef.current.altStyle.stroke = input.value;
        optionChanged();
    });
    const fillChanged = useEvent((input) => {
        setStyle({
            fill: input.value,
            stroke: style.stroke
        });
        serRef.current.style.fill = input.value;
        optionChanged();
    });
    const altFillChanged = useEvent((input) => {
        setAltStyle({
            fill: input.value,
            stroke: altStyle.stroke
        });
        serRef.current.altStyle.fill = input.value;
        optionChanged();
    });
    const optionChanged = useEvent(() => {
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const boxSizeChanged = useEvent((input) => {
        if (input.value < input.min || (input.max && input.value > input.max)) {
            return;
        }
        setOptions({
            renko: {
                rangeMode: options.renko.rangeMode,
                fields: options.renko.fields,
                boxSize: input.value
            }
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const rangeModeChanged = useEvent((menu) => {
        var input = inputNumberRef.current;
        let selectedValue = menu.selectedValue;
        options.renko.rangeMode = selectedValue;
        setRangeModeText(selectedValue);
        setOptions({
            renko: {
                rangeMode: selectedValue,
                boxSize: options.renko.boxSize,
                fields: options.renko.fields,
            }
        });
        if (selectedValue === 'ATR') {
            input.format = 'n0';
            input.min = 2;
            input.max = data.length - 2;
            input.value = wjCore.clamp(input.value, 14, data.length - 2);
            input.step = 1;
        }
        else {
            input.format = 'n0';
            input.min = 1;
            input.max = null;
            input.step = 1;
        }
        optionChanged();
    });
    const fieldsChanged = useEvent((menu) => {
        var input = inputNumberRef.current;
        let selectedValue = menu.selectedValue;
        setFieldsData(selectedValue);
        setOptions({
            renko: {
                boxSize: options.renko.boxSize,
                fields: selectedValue,
                rangeMode: options.renko.rangeMode
            }
        });
        console.log(options);
        optionChanged();
    });
    return (<div className="container-fluid">
      {/* Settings */}
      <div className="panel-group" id="settings">
        <div className="panel panel-default">
          <div id="settingsBody" className="panel-collapse collapse in">
            <div className="panel-body">
              <ul className="list-inline">
                <li>
                  <label>Box Size</label>
                  <wjInput.InputNumber initialized={initializeInput} value={options.renko.boxSize} min={0} step={1} format="n0" valueChanged={boxSizeChanged}>
                  </wjInput.InputNumber>
                </li>
                <li>
                  <wjInput.Menu header="Range Mode" value={options.renko.rangeMode} itemClicked={rangeModeChanged}>
                    <wjInput.MenuItem value="Fixed">Fixed</wjInput.MenuItem>
                    <wjInput.MenuItem value="ATR">Average True Range</wjInput.MenuItem>
                  </wjInput.Menu>
                </li>
                <li>
                  <wjInput.Menu header="Data Fields" value={options.renko.fields} itemClicked={fieldsChanged}>
                    <wjInput.MenuItem value="High">High</wjInput.MenuItem>
                    <wjInput.MenuItem value="Low">Low</wjInput.MenuItem>
                    <wjInput.MenuItem value="Open">Open</wjInput.MenuItem>
                    <wjInput.MenuItem value="Close">Close</wjInput.MenuItem>
                    <wjInput.MenuItem value="HL2">HL Avg.</wjInput.MenuItem>
                    <wjInput.MenuItem value="HLC3">HLC Avg.</wjInput.MenuItem>
                    <wjInput.MenuItem value="HLOC4">HLOC Avg.</wjInput.MenuItem>
                  </wjInput.Menu>
                </li>
              </ul>
              <ul className="list-inline">
                <li>
                  <label>Stroke</label>
                  <wjInput.InputColor value={style.stroke} valueChanged={strokeChanged}></wjInput.InputColor>
                </li>
                <li>
                  <label>Alt. Stroke</label>
                  <wjInput.InputColor value={altStyle.stroke} valueChanged={altStrokeChanged}></wjInput.InputColor>
                </li>
              </ul>
              <ul className="list-inline">
                <li>
                  <label>Fill</label>
                  <wjInput.InputColor value={style.fill} valueChanged={fillChanged}></wjInput.InputColor>
                </li>
                <li>
                  <label>Alt. Fill</label>
                  <wjInput.InputColor value={altStyle.fill} valueChanged={altFillChanged}></wjInput.InputColor>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* FinancialChart */}
      <wjFinance.FinancialChart initialized={initializeChart} itemsSource={data} bindingX="date" chartType="Renko" options={options} tooltipContent={tooltip}>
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
