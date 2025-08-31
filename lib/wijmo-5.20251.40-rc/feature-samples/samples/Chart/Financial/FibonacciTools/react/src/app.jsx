import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.chart';
import * as Input from '@mescius/wijmo.react.input';
import * as Finance from '@mescius/wijmo.react.chart.finance';
import * as Analytics from '@mescius/wijmo.react.chart.finance.analytics';
import './app.css';
import { data } from './data';
function App() {
    const [selectedFib, setSelectedFib] = useState('retracements');
    const [uptrend, setUptrend] = useState('True');
    const [properties, setProperties] = useState({
        retracements: {
            labelPosition: 'Left',
            uptrend: true,
        },
        arcs: {
            labelPosition: 'Top',
            start: new wjChart.DataPoint(46, 19.75),
            end: new wjChart.DataPoint(54, 17.1)
        },
        fans: {
            labelPosition: 'Top',
            start: new wjChart.DataPoint(10, 18.12),
            end: new wjChart.DataPoint(32, 20.53)
        },
        timeZones: {
            labelPosition: 'Right',
            startX: 0,
            endX: 3
        }
    });
    const theChartRef = useRef(null);
    const tooltip = '<b>Date:{date:MMM dd}</b><br/>' +
        '<table>' +
        '<tr><td>high</td><td>{high:c}</td><tr/>' +
        '<tr><td>low</td><td>{low:c}</td><tr/>' +
        '<tr><td>open</td><td>{open:c}</td><tr/>' +
        '<tr><td>close</td><td>{close:c}</td><tr/>' +
        '</table>';
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
    });
    const typeClick = useEvent((menu) => {
        if (menu.selectedItem != null) {
            setSelectedFib(menu.selectedValue);
        }
    });
    const uptrendChanged = useEvent((menu) => {
        if (menu.selectedItem != null) {
            setUptrend(menu.selectedValue);
            setProperties({
                retracements: {
                    labelPosition: properties.retracements.labelPosition,
                    uptrend: menu.selectedValue,
                },
                arcs: properties.arcs,
                fans: properties.fans,
                timeZones: properties.timeZones
            });
        }
    });
    const rlpChanged = useEvent((menu) => {
        if (menu.selectedValue != null) {
            setProperties({
                retracements: {
                    labelPosition: menu.selectedValue,
                    uptrend: properties.retracements.uptrend
                },
                arcs: properties.arcs,
                fans: properties.fans,
                timeZones: properties.timeZones
            });
        }
    });
    const alpChanged = useEvent((menu) => {
        if (menu.selectedValue != null) {
            setProperties({
                retracements: properties.retracements,
                arcs: {
                    labelPosition: menu.selectedValue,
                    start: properties.arcs.start,
                    end: properties.arcs.end
                },
                fans: properties.fans,
                timeZones: properties.timeZones
            });
        }
    });
    const asxChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            arcs: {
                labelPosition: properties.arcs.labelPosition,
                start: new wjChart.DataPoint(input.value, properties.arcs.start.y),
                end: properties.arcs.end
            },
            fans: properties.fans,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const asyChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            arcs: {
                labelPosition: properties.arcs.labelPosition,
                start: new wjChart.DataPoint(properties.arcs.start.x, input.value),
                end: properties.arcs.end
            },
            fans: properties.fans,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const aexChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            arcs: {
                labelPosition: properties.arcs.labelPosition,
                start: properties.arcs.start,
                end: new wjChart.DataPoint(input.value, properties.arcs.end.y)
            },
            fans: properties.fans,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const aeyChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            arcs: {
                labelPosition: properties.arcs.labelPosition,
                start: properties.arcs.start,
                end: new wjChart.DataPoint(properties.arcs.end.x, input.value)
            },
            fans: properties.fans,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const flpChanged = useEvent((menu) => {
        if (menu.selectedValue != null) {
            setProperties({
                retracements: properties.retracements,
                fans: {
                    labelPosition: menu.selectedValue,
                    start: properties.fans.start,
                    end: properties.fans.end
                },
                arcs: properties.arcs,
                timeZones: properties.timeZones
            });
        }
    });
    const fsxChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: {
                labelPosition: properties.fans.labelPosition,
                start: new wjChart.DataPoint(input.value, properties.fans.start.y),
                end: properties.fans.end
            },
            arcs: properties.arcs,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const fsyChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: {
                labelPosition: properties.fans.labelPosition,
                start: new wjChart.DataPoint(properties.fans.start.x, input.value),
                end: properties.fans.end
            },
            arcs: properties.arcs,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const fexChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: {
                labelPosition: properties.fans.labelPosition,
                start: properties.fans.start,
                end: new wjChart.DataPoint(input.value, properties.fans.end.y)
            },
            arcs: properties.arcs,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const feyChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: {
                labelPosition: properties.fans.labelPosition,
                start: properties.fans.start,
                end: new wjChart.DataPoint(properties.fans.end.x, input.value)
            },
            arcs: properties.arcs,
            timeZones: properties.timeZones
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const tlpChanged = useEvent((menu) => {
        if (menu.selectedValue != null) {
            setProperties({
                retracements: properties.retracements,
                fans: properties.fans,
                arcs: properties.arcs,
                timeZones: {
                    labelPosition: menu.selectedValue,
                    startX: properties.timeZones.startX,
                    endX: properties.timeZones.endX
                }
            });
        }
    });
    const tsxChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: properties.fans,
            arcs: properties.arcs,
            timeZones: {
                labelPosition: properties.timeZones.labelPosition,
                startX: input.value,
                endX: properties.timeZones.endX
            }
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    const texChanged = useEvent((input) => {
        setProperties({
            retracements: properties.retracements,
            fans: properties.fans,
            arcs: properties.arcs,
            timeZones: {
                labelPosition: properties.timeZones.labelPosition,
                startX: properties.timeZones.startX,
                endX: input.value
            }
        });
        if (theChartRef.current) {
            theChartRef.current.invalidate();
        }
    });
    return (<div className="container-fluid">
      <div className="panel-group" id="settings">
        <div className="panel panel-default">
          <div id="settingsBody" className="panel-collapse collapse in">
            <div className="panel-body">
              <ul className="list-inline">
                <li>
                  <Input.Menu header="Type" value={selectedFib} itemClicked={typeClick}>
                    <Input.MenuItem value="arcs">Arcs</Input.MenuItem>
                    <Input.MenuItem value="fans">Fans</Input.MenuItem>
                    <Input.MenuItem value="retracements">Retracements</Input.MenuItem>
                    <Input.MenuItem value="timeZones">Time Zones</Input.MenuItem>
                  </Input.Menu>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'retracements' ? "block" : "none" }}>
                <li>
                  <Input.Menu header="Uptrend" value={properties.retracements.uptrend} itemClicked={uptrendChanged}>
                    <Input.MenuItem value={true}>True</Input.MenuItem>
                    <Input.MenuItem value={false}>False</Input.MenuItem>
                  </Input.Menu>
                </li>
                <li>
                  <Input.Menu header="Label Position" value={properties.retracements.labelPosition} itemClicked={rlpChanged}>
                    <Input.MenuItem value="Left">Left</Input.MenuItem>
                    <Input.MenuItem value="Center">Center</Input.MenuItem>
                    <Input.MenuItem value="Right">Right</Input.MenuItem>
                  </Input.Menu>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'arcs' ? "block" : "none" }}>
                <Input.Menu header="Label Position" value={properties.arcs.labelPosition} itemClicked={alpChanged}>
                  <Input.MenuItem value="None">None</Input.MenuItem>
                  <Input.MenuItem value="Top">Top</Input.MenuItem>
                  <Input.MenuItem value="Center">Center</Input.MenuItem>
                  <Input.MenuItem value="Bottom">Bottom</Input.MenuItem>
                </Input.Menu>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'arcs' ? "block" : "none" }}>
                <li>
                  <label>Start X</label>
                  <Input.InputNumber value={properties.arcs.start.x} step={1} valueChanged={asxChanged}>
                  </Input.InputNumber>
                </li>
                <li>
                  <label>Start Y</label>
                  <Input.InputNumber value={properties.arcs.start.y} step={1} valueChanged={asyChanged}>
                  </Input.InputNumber>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'arcs' ? "block" : "none" }}>
                <li>
                  <label>End X</label>
                  <Input.InputNumber value={properties.arcs.end.x} step={1} valueChanged={aexChanged}>
                  </Input.InputNumber>
                </li>
                <li>
                  <label>End Y</label>
                  <Input.InputNumber value={properties.arcs.end.y} step={1} valueChanged={aeyChanged}>
                  </Input.InputNumber>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'fans' ? "block" : "none" }}>
                <Input.Menu header="Label Position" value={properties.fans.labelPosition} itemClicked={flpChanged}>
                  <Input.MenuItem value="None">None</Input.MenuItem>
                  <Input.MenuItem value="Top">Top</Input.MenuItem>
                  <Input.MenuItem value="Center">Center</Input.MenuItem>
                  <Input.MenuItem value="Bottom">Bottom</Input.MenuItem>
                </Input.Menu>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'fans' ? "block" : "none" }}>
                <li>
                  <label>Start X</label>
                  <Input.InputNumber value={properties.fans.start.x} step={1} valueChanged={fsxChanged}>
                  </Input.InputNumber>
                </li>
                <li>
                  <label>Start Y</label>
                  <Input.InputNumber value={properties.fans.start.y} step={1} valueChanged={fsyChanged}>
                  </Input.InputNumber>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'fans' ? "block" : "none" }}>
                <li>
                  <label>End X</label>
                  <Input.InputNumber value={properties.fans.end.x} step={1} valueChanged={fexChanged}>
                  </Input.InputNumber>
                </li>
                <li>
                  <label>End Y</label>
                  <Input.InputNumber value={properties.fans.end.y} step={1} valueChanged={feyChanged}>
                  </Input.InputNumber>
                </li>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'timeZones' ? "block" : "none" }}>
                <Input.Menu header="Label Position" value={properties.timeZones.labelPosition} itemClicked={tlpChanged}>
                  <Input.MenuItem value="None">None</Input.MenuItem>
                  <Input.MenuItem value="Left">Left</Input.MenuItem>
                  <Input.MenuItem value="Center">Center</Input.MenuItem>
                  <Input.MenuItem value="Right">Right</Input.MenuItem>
                </Input.Menu>
              </ul>
              <ul className="list-inline" style={{ display: selectedFib === 'timeZones' ? "block" : "none" }}>
                <li>
                  <label>Start X</label>
                  <Input.InputNumber value={properties.timeZones.startX} step={1} valueChanged={tsxChanged}>
                  </Input.InputNumber>
                </li>
                <li>
                  <label>End X</label>
                  <Input.InputNumber value={properties.timeZones.endX} step={1} valueChanged={texChanged}>
                  </Input.InputNumber>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Finance.FinancialChart itemsSource={data} bindingX="date" symbolSize={6} tooltipContent={tooltip} chartType="Candlestick" initialized={initializeChart}>
        <Finance.FinancialChartSeries binding="high,low,open,close" name="Box Inc"/>
        <Analytics.FlexChartFibonacci binding="close" symbolSize={1} name="Retracements" 
    // style= "fill: 'red', stroke: 'red', strokeWidth:0.5, fontSize:10"
    labelPosition={properties.retracements.labelPosition} uptrend={properties.retracements.uptrend} visibility={selectedFib === 'retracements' ? 'Visible' : 'Hidden'}>
        </Analytics.FlexChartFibonacci>
        <Analytics.FlexChartFibonacciArcs binding="close" name="Arcs" start={properties.arcs.start} end={properties.arcs.end} labelPosition={properties.arcs.labelPosition} visibility={selectedFib === 'arcs' ? 'Visible' : 'Hidden'}>
        </Analytics.FlexChartFibonacciArcs>
        <Analytics.FlexChartFibonacciFans binding="close" name="Fans" start={properties.fans.start} end={properties.fans.end} labelPosition={properties.fans.labelPosition} visibility={selectedFib === 'fans' ? 'Visible' : 'Hidden'}>
        </Analytics.FlexChartFibonacciFans>
        <Analytics.FlexChartFibonacciTimeZones binding="close" name="TimeZones" startX={properties.timeZones.startX} endX={properties.timeZones.endX} labelPosition={properties.timeZones.labelPosition} visibility={selectedFib === 'timeZones' ? 'Visible' : 'Hidden'}>
        </Analytics.FlexChartFibonacciTimeZones>
      </Finance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
