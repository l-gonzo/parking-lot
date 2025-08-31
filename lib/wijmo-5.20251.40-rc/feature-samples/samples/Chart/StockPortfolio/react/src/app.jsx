import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { getCompany } from './data';
import { Portfolio } from './portfolio';
function App() {
    const [time, setTime] = useState(0);
    const [selectedCompany, setSelectedCompany] = useState('');
    const [addBtnDisabled, setAddBtnDisabled] = useState(true);
    const portfolioRef = useRef(new Portfolio());
    const flexChartRef = useRef(null);
    useEffect(() => {
        initTableHeader();
        portfolioRef.current.view.currentChanged.addHandler(currentChanged);
        portfolioRef.current.itemsChanged.addHandler(() => forceUpdate());
    }, []);
    const forceUpdate = () => {
        setTime(new Date().getTime());
    };
    const currentChanged = () => {
        var p = portfolioRef.current, chart = flexChartRef.current;
        if (chart && p) {
            var symbol = p.view.currentItem ? p.view.currentItem.symbol : null, selSeries = null;
            for (var i = 0; i < chart.series.length; i++) {
                if (chart.series[i].name == symbol) {
                    selSeries = chart.series[i];
                    break;
                }
            }
            chart.selection = selSeries;
        }
        forceUpdate();
    };
    const selectionChanged = (sender, args) => {
        var chart = sender, symbol = chart.selection ? chart.selection.name : null, selSeries = null, p = portfolioRef.current;
        //
        if (symbol == null) {
            p.view.moveCurrentToPosition(-1);
        }
        else {
            for (var i = 0; i < p.view.items.length; i++) {
                if (p.view.items[i].symbol == symbol) {
                    p.view.moveCurrentToPosition(i);
                    break;
                }
            }
        }
    };
    const initTableHeader = () => {
        let portfolio = portfolioRef.current, ths = document.querySelectorAll('th'), vals = ['name', 'symbol', 'chart', 'lastPrice', 'change', 'shares', 'purchasePrice', 'costBasis', 'marketValue', 'gain'], names = ['Name', 'Symbol', 'Chart', 'Last Price', 'Change', 'Shares', 'Price', 'Cost Basis', 'Market Value', 'Gain'];
        //
        vals.forEach((v, i) => {
            let th = ths[i], name = names[i];
            //
            updateSortIndicator(portfolio.view, v, name, th.childNodes[0]);
            portfolio.view.collectionChanged.addHandler(((view, binding, name, ele) => {
                return () => {
                    updateSortIndicator(view, binding, name, ele);
                };
            })(portfolio.view, v, name, th.childNodes[0]));
            th.addEventListener('click', ((view, binding) => {
                return args => {
                    applySort(view, binding, args);
                };
            })(portfolio.view, v));
        });
    };
    const updateSortIndicator = (view, binding, header, element) => {
        if (view) {
            var sd = view.sortDescriptions, sortIndicator = '';
            if (sd.length > 0 && sd[0].property == binding) {
                sortIndicator = sd[0].ascending ? ' ▲' : ' ▼';
            }
            element.innerText = header + sortIndicator;
        }
    };
    const applySort = (view, binding, args) => {
        if (view) {
            var sd = view.sortDescriptions;
            if (args.ctrlKey) { // clear sort on ctrl-click
                sd.clear();
            }
            else { // add/reverse sort on clicked column
                var ascending = true;
                if (sd.length > 0 && sd[0].property == binding) {
                    ascending = !sd[0].ascending;
                }
                var sdNew = new wjCore.SortDescription(binding, ascending);
                sd.splice(0, sd.length, sdNew);
            }
        }
    };
    const autoCompleteChanged = (autoComplete) => {
        if (autoComplete.selectedValue != null && autoComplete.selectedValue != '') {
            portfolioRef.current.newItemSymbol = autoComplete.selectedValue;
            setSelectedCompany(autoComplete.selectedValue);
            setAddBtnDisabled(false);
        }
        else {
            portfolioRef.current.newItemSymbol = '';
            setSelectedCompany('');
            setAddBtnDisabled(true);
        }
    };
    const addBtnClick = () => {
        portfolioRef.current.addNewItem();
        setSelectedCompany('');
        setAddBtnDisabled(true);
    };
    const onChartPeriodChanged = (type) => {
        if (portfolioRef.current.chartPeriod == type) {
            return;
        }
        portfolioRef.current.chartPeriod = type;
        forceUpdate();
    };
    const renderTBodyItems = () => {
        return portfolioRef.current.view.items.map((item, index) => {
            let isActive = (item && item.symbol) == (portfolioRef.current.view.currentItem && portfolioRef.current.view.currentItem.symbol);
            return (<tr key={index} className={`${isActive ? "active" : ""}`} onClick={() => portfolioRef.current.view.moveCurrentTo(item)}>
          <td className="clipCell">
            <span style={{ backgroundColor: item.color, width: '1.5rem', display: 'inline-block', marginRight: '0.5rem' }}>&nbsp;</span>
            {item.name}
          </td>
          <td>
            <a href={`https://www.quandl.com/data/WIKI/${item && item.symbol}`} target="blank">
              {item && item.symbol}
            </a>
          </td>
          <td className="text-center">
            <input type="checkbox" checked={item.chart} onChange={() => {
                    item.chart = !item.chart;
                    forceUpdate();
                }}/>
          </td>
          <td className="text-right">
            {wjCore.Globalize.format(item.lastPrice, 'n2')}
          </td>
          <td className="text-right">
            <span style={{ color: getAmountColor(item.change) }}>
              {wjCore.Globalize.format(item.changePercent, 'p2')}
            </span>
          </td>
          <td className="text-right inputCell" style={{ padding: "2px" }}>
            <wjInput.InputNumber value={item.shares || ""} isRequired={false} min={0} format='n0'/>
          </td>
          <td className="text-right inputCell" style={{ padding: "2px" }}>
            <wjInput.InputNumber value={item.purchasePrice || ""} isRequired={false} min={0} format='n2'/>
          </td>
          <td className="text-right">
            {wjCore.Globalize.format(item.costBasis, 'n2')}
          </td>
          <td className="text-right">
            {wjCore.Globalize.format(item.marketValue, 'n2')}
          </td>
          <td className="text-right">
            <span style={{ color: getAmountColor(item.gain) }}>
              {wjCore.Globalize.format(item.gainPercent, 'p2')}
            </span>
          </td>
          <td className="text-center">
            <a onClick={() => portfolioRef.current.removeItem(item && item.symbol)}>
              <span className="glyphicon glyphicon-remove" style={{ color: "#D14836" }}></span>
            </a>
          </td>
        </tr>);
        });
    };
    const renderFlexCharSeries = () => {
        return portfolioRef.current.view.items.map((item, index) => {
            return (<wjChart.FlexChartSeries key={index} itemsSource={item.chartData} name={item && item.symbol} style={{ stroke: item.color }} visibility={item.chart ? "Visible" : "Hidden"}/>);
        });
    };
    const getAmountColor = (amount) => {
        if (amount) {
            return amount < -0.01 ? '#9F3912' : amount > 0.01 ? '#217648' : '#b0b0b0';
        }
    };
    return (<div className="container-fluid">
      <div className="panel panel-default">
        <div className="panel-heading">Portfolio</div>
        <div className="table-responsive" style={{ overflowY: "visible" }}>
          <table className="table table-condensed">
            <thead>
              <tr style={{ cursor: "pointer" }}>
                <th className="text-left" style={{ width: "23px" }}><span>Name</span></th>
                <th className="text-left"><span>Symbol</span></th>
                <th className="text-center"><span>Chart</span></th>
                <th className="text-right"><span>Last Price</span></th>
                <th className="text-right"><span>Change</span></th>
                <th className="text-right"><span>Shares</span></th>
                <th className="text-right"><span>Price</span></th>
                <th className="text-right"><span>Cost Basis</span></th>
                <th className="text-right"><span>Market Value</span></th>
                <th className="text-right"><span>Gain</span></th>
                <th className="text-center">Remove</th>
              </tr>
            </thead>
            <tbody>
              {renderTBodyItems()}
            </tbody>
            <tfoot>
              <tr className="panel-footer" onClick={() => portfolioRef.current.view.moveCurrentTo(null)}>
                <td className="text-right">
                  <b>Add to portfolio:</b>
                </td>
                <td colSpan={4}>
                  <div className="input-group">
                    <wjInput.AutoComplete itemsSourceFunction={getCompany} displayMemberPath="symbolName" selectedValuePath="symbol" selectedValue={selectedCompany} showDropDownButton={false} placeholder="company name or symbol" selectedIndexChanged={autoCompleteChanged} cssMatch="match"/>
                    <span>
                      <button className="btn btn-primary" disabled={addBtnDisabled} onClick={() => addBtnClick()}>
                        <span className="glyphicon glyphicon-plus"></span>
                      </button>
                    </span>
                  </div>
                </td>
                <td className="text-right" colSpan={2}><b>Total:</b></td>
                <td className="text-right"><b>{wjCore.Globalize.format(portfolioRef.current.cost, 'n2')}</b></td>
                <td className="text-right"><b>{wjCore.Globalize.format(portfolioRef.current.value, 'n2')}</b></td>
                <td className="text-right">
                  <span style={{ color: getAmountColor(portfolioRef.current.gain) }}>
                    <b>{wjCore.Globalize.format(portfolioRef.current.value, 'p2')}</b>
                  </span>
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <div className="panel panel-default">
        <div className="panel-heading">
          Chart
          <div className="btn-group btn-group-xs pull-right">
            <button type="button" style={{ visibility: "hidden" }} className={`btn btn-default ${portfolioRef.current.chartPeriod == 0 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(0)}>YTD</button>
            <button type="button" style={{ visibility: "hidden" }} className={`btn btn-default ${portfolioRef.current.chartPeriod == 1 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(1)}>6m</button>
            <button type="button" className={`btn btn-default ${portfolioRef.current.chartPeriod == 2 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(2)}>12m</button>
            <button type="button" className={`btn btn-default ${portfolioRef.current.chartPeriod == 3 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(3)}>24m</button>
            <button type="button" className={`btn btn-default ${portfolioRef.current.chartPeriod == 4 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(4)}>36m</button>
            <button type="button" className={`btn btn-default ${portfolioRef.current.chartPeriod == 5 ? 'active' : ''}`} onClick={() => onChartPeriodChanged(5)}>All</button>
          </div>
        </div>
        <wjChart.FlexChart selectionMode="Series" binding="change" bindingX="date" chartType="Line" initialized={(control) => flexChartRef.current = control} selectionChanged={selectionChanged}>
          {renderFlexCharSeries()}
          <wjChart.FlexChartAxis wjProperty="axisY" format="p0"/>
          <wjChart.FlexChartAxis wjProperty="axisX" format="MMM-yyyy"/>
          <wjChart.FlexChartLegend position="None"/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
