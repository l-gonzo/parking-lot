import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as chart from '@mescius/wijmo.chart';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    const [year, setYear] = useState(1800);
    const [yrMin, setYrMin] = useState(1800);
    const [yrMax, setYrMax] = useState(2009);
    const [animating, setAnimating] = useState(0);
    const [customCSS, setCustomCSS] = useState('wj-control wj-flexchart ');
    const animLengthRef = useRef(15000);
    useEffect(() => {
        toggleAnimation();
        data.currentChanged.addHandler(() => {
            setCustomCSS('wj-control wj-flexchart ' + (data.currentItem ? 'tracking-country' : ''));
        });
    }, []);
    const chartItemFormatter = useEvent((engine, hitTestInfo, defaultFormat) => {
        if (hitTestInfo.chartElement == chart.ChartElement.SeriesSymbol) {
            let fill = 'black', stroke = 'black';
            switch (hitTestInfo.item.region) {
                case 'Sub-Saharan Africa':
                    fill = '#1F77B4';
                    break;
                case 'South Asia':
                    fill = '#FF7F0E';
                    break;
                case 'Middle East & North Africa':
                    fill = '#2CA02C';
                    break;
                case 'America':
                    fill = '#D62728';
                    break;
                case 'Europe & Central Asia':
                    fill = '#9467BD';
                    break;
                case 'East Asia & Pacific':
                    fill = '#8C564B';
                    break;
            }
            engine.fill = fill;
            engine.stroke = stroke;
            engine.strokeWidth = 1;
            defaultFormat();
        }
    });
    const toggleAnimation = useEvent(() => {
        if (animating) {
            stopAnimation();
        }
        else {
            let min = (year < yrMax - 10) ? year : yrMin, max = yrMax, duration = animLengthRef.current * (max - min) / (yrMax - yrMin);
            let anim = wjcCore.animate((pct) => {
                setYearFn(Math.round(min + (max - min) * pct));
                if (pct == 1) {
                    stopAnimation();
                }
            }, duration);
            setAnimating(anim);
        }
    });
    const stopAnimation = useEvent(() => {
        if (animating) {
            clearInterval(animating);
            setAnimating(0);
        }
    });
    const onChartInitialized = useEvent((sender) => {
        sender.tooltip.content = function (ht) {
            let item = ht.item;
            return `<b>${item.name}</b><br/>${wjcCore.Globalize.format(item.yearPopulation, 'g1,,')} million people`;
        };
        sender.hostElement.addEventListener('mousedown', () => {
            stopAnimation();
        }, true);
    });
    const onGaugeInitialized = useEvent((sender) => {
        sender.face.thickness = 0.08;
        sender.hostElement.addEventListener('mousedown', () => {
            stopAnimation();
        }, true);
    });
    const onGaugeValueChanged = useEvent((sender) => {
        setYearFn(sender.value);
    });
    const setYearFn = useEvent((value) => {
        setYear(value);
        updateData();
    });
    const updateData = useEvent(() => {
        let items = data.items;
        items.forEach((item) => {
            item.yearIncome = interpolate(item.income, year);
            item.yearLifeExpectancy = interpolate(item.lifeExpectancy, year);
            let pop = interpolate(item.population, year);
            if (pop > 1000000)
                pop = Math.round(pop / 1000000) * 1000000;
            item.yearPopulation = pop;
        });
        data.refresh();
    });
    const interpolate = useEvent((arr, year) => {
        let min = 0, max = arr.length - 1, cur, item;
        while (min <= max) {
            cur = (min + max) >>> 1,
                item = arr[cur];
            if (item[0] > year) {
                max = cur - 1;
            }
            else if (item[0] < year) {
                min = cur + 1;
            }
            else {
                return item[1]; // found year, no need to interpolate
            }
        }
        // before the first/after the last
        if (min == 0)
            return arr[min][1];
        if (min == arr.length)
            return arr[max][1];
        // in range: interpolate
        let pct = (year - arr[max][0]) / (arr[min][0] - arr[max][0]);
        return arr[max][1] + pct * (arr[min][1] - arr[max][1]);
    });
    return (<div className="container-fluid">
      <div className="yearpicker">
        <wjGauge.LinearGauge value={year} min={yrMin} max={yrMax} isReadOnly={false} isAnimated={false} thumbSize={30} valueChanged={onGaugeValueChanged} initialized={onGaugeInitialized}>
          <wjGauge.Range wjProperty="pointer" thickness={0.08}/>
        </wjGauge.LinearGauge>
        <button className="btn btn-success" onClick={toggleAnimation}>
          <span className={animating ? 'glyphicon-stop glyphicon' : 'glyphicon-play glyphicon'}></span>
        </button>
      </div>
      <div style={{ position: "relative" }}>
        <div className="watermark">
          {year}
        </div>
        <wjChart.FlexChart initialized={onChartInitialized} itemsSource={data} chartType="Bubble" itemFormatter={chartItemFormatter} options={{ bubble: { minSize: 5, maxSize: 100 } }} bindingX="yearIncome" tooltipContent="<b>{item.name}</b><br/>{yearPopulation:g1,,} million people" selectionMode="Point" className={customCSS}>
          <wjChart.FlexChartSeries binding="yearLifeExpectancy,yearPopulation"/>
          <wjChart.FlexChartAxis wjProperty="axisX" title="income per capita (inflation-adjusted US dollars)" majorGrid={false} axisLine={true} min={300} max={100000} logBase={10}/>
          <wjChart.FlexChartAxis wjProperty="axisY" title="life expectancy (years)" majorGrid={false} axisLine={true} min={20} max={85} majorUnit={10}/>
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
