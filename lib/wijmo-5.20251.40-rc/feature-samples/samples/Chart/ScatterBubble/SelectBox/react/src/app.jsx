import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { getData } from './data';
const wjSelected = 'wj-state-selected';
function App() {
    const [series1] = useState(getData(50, 0, 3));
    const [series2] = useState(getData(40, 100, 12));
    const [series3] = useState(getData(30, -100, 24));
    const renderedRef = useRef(false);
    const selectionsRef = useRef([]);
    const mouseDownRef = useRef(false);
    const startRef = useRef(null);
    const endRef = useRef(null);
    const selectorRef = useRef(null);
    const offsetRef = useRef(null);
    const mousePtRef = useRef(null);
    const isTouchRef = useRef(false);
    const itemsRef = useRef([]);
    const chartRef = useRef(null);
    const chartInitialized = (sender) => {
        chartRef.current = sender;
    };
    const chartRendered = (sender) => {
        if (!renderedRef.current) {
            sender.hostElement.addEventListener('mousedown', $_chartMouseDown);
            sender.hostElement.addEventListener('mousemove', $_chartMouseMove);
            sender.hostElement.addEventListener('mouseup', $_chartMouseUp);
            sender.hostElement.addEventListener('mouseleave', $_chartMouseLeave);
            sender.hostElement.addEventListener('click', $_chartClick);
            window.addEventListener('touchstart', () => isTouchRef.current = true, false);
            //
            // boolean flag - don't re-add event listener after resize
            renderedRef.current = true;
            //
            selectorRef.current = document.querySelector('#plotSelection');
            sender.hostElement.appendChild(selectorRef.current);
        }
        else {
            // *visually* restore selection after redraw (ex. resize browser, change chart type)
            $_restoreSelection();
        }
    };
    const $_clearSelection = () => {
        selectionsRef.current.forEach((item) => {
            let series = item.series, el = series.getPlotElement(item.pointIndex);
            //
            if (el) {
                wjCore.removeClass(el, wjSelected);
            }
        });
        //
        selectionsRef.current.length = 0;
    };
    // helper for adding chart selection
    const $_addSelection = (ht) => {
        wjCore.addClass(ht.series.getPlotElement(ht.pointIndex), wjSelected);
        selectionsRef.current.push({
            series: ht.series,
            pointIndex: ht.pointIndex
        });
    };
    // helper for removing chart selection
    const $_removeSelection = (ht) => {
        let items = selectionsRef.current.filter((item) => item.series === ht.series && item.pointIndex === ht.pointIndex), idx = items && items.length > 0 ? selectionsRef.current.indexOf(items[0]) : -1;
        //
        if (idx >= 0) {
            selectionsRef.current.splice(idx, 1);
            wjCore.removeClass(ht.series.getPlotElement(ht.pointIndex), wjSelected);
        }
    };
    // finds selected plot elements after rendering and applies CSS to visually represent selection
    const $_restoreSelection = () => {
        selectionsRef.current.forEach((item) => {
            let series = item.series, el = series.getPlotElement(item.pointIndex);
            //
            if (el) {
                wjCore.addClass(el, wjSelected);
            }
        });
    };
    // helper to hide the selector
    const $_hideSelector = () => {
        wjCore.setCss(selectorRef.current, {
            'visibility': 'hidden',
            'width': 0,
            'height': 0,
            'left': 0,
            'top': 0
        });
    };
    // selects plot elements within drawn rectangle
    const $_selectWithinRect = (rect) => {
        if (!rect || !chartRef.current) {
            return;
        }
        //
        chartRef.current.series.forEach((item) => {
            let pointCount = item._getLength();
            //
            for (let j = 0; j < pointCount; j++) {
                let el = item.getPlotElement(j);
                //
                if ($_elementInBounds(el, rect)) {
                    $_addSelection({
                        series: item,
                        pointIndex: j
                    });
                }
            }
        });
    };
    // helper to determine if plot element is within the bounds of the drawn rectangle
    const $_elementInBounds = (el, rect) => {
        let box = el.getBoundingClientRect();
        return !(box.left > rect.right || box.right < rect.left || box.top > rect.bottom || box.bottom < rect.top);
    };
    // clear selection for button click
    const $_clear = () => {
        $_clearSelection();
        // update length for view
        itemsRef.current.length = 0;
    };
    const $_chartClick = (e) => {
        if (mouseDownRef.current && !isTouchRef.current) {
            isTouchRef.current = false;
            return;
        }
        //
        let p = wjCore.mouseToPage(e);
        if (mousePtRef.current.x !== p.x || mousePtRef.current.y !== p.y) {
            return;
        }
        //
        let element = e.target, ht = chartRef.current.hitTest(e), selected = false, chartType = chartRef.current.chartType;
        //
        selected = selectionsRef.current.some((item) => {
            return item.series === ht.series && item.pointIndex === ht.pointIndex;
        });
        //
        if (ht && ht.series && !selected && ((ht.distance <= 0 && (chartType == 0 || chartType == 1)) || ht.distance <= 15) && isTouchRef.current) {
            // remove selection
            if (wjCore.hasClass(element, wjSelected)) {
                $_removeSelection(ht);
            }
            else {
                // add selection
                $_addSelection(ht);
            }
        }
        else if (selected && ((ht.distance <= 0 && (chartType == 0 || chartType == 1)) || ht.distance <= 15) && isTouchRef.current) {
            $_removeSelection(ht);
        }
        else {
            $_clearSelection();
        }
        //
        isTouchRef.current = false;
        // update length for view
        itemsRef.current.length = 0;
        itemsRef.current.push.apply(itemsRef.current, selectionsRef.current);
    };
    const $_chartMouseDown = (e) => {
        mousePtRef.current = wjCore.mouseToPage(e);
        mouseDownRef.current = true;
        e.preventDefault();
    };
    const $_chartMouseUp = (e) => {
        var _a;
        if (startRef.current != null) {
            startRef.current = null;
        }
        //
        if (endRef.current != null) {
            let host = chartRef.current.hostElement;
            offsetRef.current = wjCore.getElementRect(host);
            let style = host.getAttribute('style');
            offsetRef.current.left = offsetRef.current.left + parseInt(style ? style['padding-left'].replace('px', '') : 0);
            offsetRef.current.top = offsetRef.current.top + parseInt(style ? style['padding-top'].replace('px', '') : 0);
            //
            endRef.current = startRef.current = null;
            //
            $_clear();
            $_selectWithinRect((_a = selectorRef.current) === null || _a === void 0 ? void 0 : _a.getBoundingClientRect());
            //
            // update length for view
            itemsRef.current.length = 0;
            itemsRef.current.push.apply(itemsRef.current, selectionsRef.current);
            //
            e.preventDefault();
        }
        //
        $_hideSelector();
        mouseDownRef.current = false;
    };
    const $_chartMouseMove = (e) => {
        let p = wjCore.mouseToPage(e);
        if (!mouseDownRef.current || (mousePtRef.current.x == p.x && mousePtRef.current.y == p.y)) {
            return;
        }
        //
        let pt = e instanceof MouseEvent ? new wjCore.Point(e.pageX, e.pageY) : new wjCore.Point(e.changedTouches[0].pageX, e.changedTouches[0].pageY);
        //
        if (startRef.current != null) {
            endRef.current = pt;
            // update selector rectangle
            let w = pt.x - startRef.current.x;
            let h = pt.y - startRef.current.y;
            //
            if (w >= 0) {
                wjCore.setCss(selectorRef.current, {
                    'left': startRef.current.x - offsetRef.current.left,
                    'width': w
                });
            }
            else {
                wjCore.setCss(selectorRef.current, {
                    'left': pt.x - offsetRef.current.left,
                    'width': -w
                });
            }
            if (h >= 0) {
                wjCore.setCss(selectorRef.current, {
                    'top': startRef.current.y - offsetRef.current.top,
                    'height': h
                });
            }
            else {
                wjCore.setCss(selectorRef.current, {
                    'top': pt.y - offsetRef.current.top,
                    'height': -h
                });
            }
        }
        else {
            wjCore.setCss(selectorRef.current, {
                'visibility': 'visible'
            });
            if (selectorRef.current) {
                offsetRef.current = wjCore.getElementRect(selectorRef.current);
            }
            startRef.current = pt;
        }
        e.preventDefault();
    };
    const $_chartMouseLeave = (e) => {
        if (startRef.current) {
            startRef.current = endRef.current = null;
            mouseDownRef.current = false;
            $_hideSelector();
        }
    };
    return (<div className="container-fluid">
      <div id="plotSelection"></div>
      <wjChart.FlexChart chartType="Scatter" bindingX="x" initialized={chartInitialized} rendered={chartRendered}>
        <wjChart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries name="Experiment 1" itemsSource={series1} bindingX="x" binding="y">
        </wjChart.FlexChartSeries>
        <wjChart.FlexChartSeries name="Experiment 2" itemsSource={series2} bindingX="x" binding="y">
        </wjChart.FlexChartSeries>
        <wjChart.FlexChartSeries name="Experiment 3" itemsSource={series3} bindingX="x" binding="y">
        </wjChart.FlexChartSeries>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
