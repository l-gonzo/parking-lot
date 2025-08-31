import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import './app.css';
import { getData, comboData } from './data';
function App() {
    const [refresh, setRefresh] = useState(0);
    const [data, setData] = useState(null);
    const [selectedSymbol, setSelectedSymbol] = useState('box');
    const [options, setOptions] = useState({
        lineBreak: {
            newLineBreaks: 3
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
    useEffect(() => {
        setDataSource();
    }, [selectedSymbol]);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        serRef.current = flex.series[0];
        setRefresh(refresh + 1);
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
    const selectedSymbolChanged = useEvent((combo) => {
        setSelectedSymbol(combo.selectedValue);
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
    const getSeriesName = (symbol) => {
        const found = comboData.find(item => item.symbol === symbol.toLowerCase());
        return found ? found.name : symbol.toUpperCase();
    };
    const linesChanged = useEvent((input) => {
        if (input.value < input.min || (input.max && input.value > input.max)) {
            return;
        }
        setOptions({
            lineBreak: {
                newLineBreaks: input.value
            }
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const setDataSource = useEvent(() => {
        var symbol = selectedSymbol;
        setData(getData(symbol));
    });
    return (<div className="container-fluid">
      {/* Settings */}
      <div className="panel-group" id="settings">
        <div className="panel panel-default">
          <div id="settingsBody" className="panel-collapse collapse in">
            <div className="panel-body">
              <ul className="list-inline">
                <li>
                  <label>Symbol</label>
                  <wjInput.ComboBox itemsSource={comboData} displayMemberPath="name" selectedValuePath="symbol" selectedValue={selectedSymbol} selectedIndexChanged={selectedSymbolChanged}/>
                </li>
              </ul>
              <ul className="list-inline">
                <li>
                  <label># of Lines in Break</label>
                  <wjInput.InputNumber value={options.lineBreak.newLineBreaks} step={1} min={1} valueChanged={linesChanged}/>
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
      <wjFinance.FinancialChart initialized={initializeChart} itemsSource={data} options={options} bindingX="date" chartType="LineBreak" tooltipContent={tooltip}>
        <wjFinance.FinancialChartSeries binding="high,low,open,close" name={getSeriesName(selectedSymbol)} style={style} altStyle={altStyle}></wjFinance.FinancialChartSeries>
        <wjChart.FlexChartLegend position="None"/>
      </wjFinance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
