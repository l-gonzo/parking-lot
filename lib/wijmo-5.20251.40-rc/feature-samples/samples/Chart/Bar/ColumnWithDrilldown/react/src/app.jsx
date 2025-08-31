import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjCharts from '@mescius/wijmo.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import './app.css';
import { data, getGroupData, groupedViewData, palette } from './data';
function App() {
    const chartRef = useRef(null);
    const headerRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        chartRef.current = flex;
        headerRef.current = document.querySelector('#header');
        headerRef.current.addEventListener('click', (e) => handleHeaderClick(e));
    });
    const selectionChanged = useEvent(() => {
        if (chartRef.current.selection) {
            let point = chartRef.current.selection.collectionView.currentItem;
            if (point && point.group && !point.group.isBottomLevel) {
                showGroup(point.group);
            }
        }
    });
    const handleHeaderClick = (e) => {
        if (e.target.nodeName === 'A') {
            e.preventDefault();
            // get the link path
            let path = e.target.href;
            path = path.substr(path.lastIndexOf('#') + 1);
            let paths = path.split('/');
            // find the group that matches the path
            let src = data;
            for (let i = 1; i < paths.length; i++) {
                for (let j = 0; j < src.groups.length; j++) {
                    let group = src.groups[j];
                    if (group.name == paths[i]) {
                        src = group;
                        break;
                    }
                }
            }
            // show the selected group
            showGroup(src);
        }
    };
    const showGroup = (group) => {
        updateChartHeader(group);
        var level = 'level' in group ? group.level + 1 : 0;
        chartRef.current.axisX.title = wijmo.toHeaderCase(data.groupDescriptions[level].propertyName);
        // update the series color (use a different one for each level)
        var palette = chartRef.current.palette || wjCharts.Palettes.standard;
        chartRef.current.series[0].style = {
            fill: palette[level],
            stroke: palette[level]
        };
        //
        // update data
        chartRef.current.itemsSource = getGroupData(group);
        chartRef.current.selection = null;
    };
    const updateChartHeader = (group) => {
        let item = group.items[0], path = '', headers = [];
        //
        for (let i = 0; i <= group.level; i++) {
            let prop = data.groupDescriptions[i].propertyName, hdr = wijmo.format('<a href="#{path}">{prop}</a>: {value}', {
                path: path,
                prop: wijmo.toHeaderCase(prop),
                value: item[prop]
            });
            headers.push(hdr);
            path += '/' + item[prop];
        }
        //
        headerRef.current.innerHTML = headers.length > 0
            ? 'IMF estimates GDP(nominal) GDP for ' + headers.join(', ')
            : 'IMF estimates GDP(nominal) GDP';
    };
    return (<div className="container-fluid">
      <h4 id="header">IMF estimates GDP(nominal) GDP</h4>
      <wjChart.FlexChart bindingX="name" selectionMode="Point" itemsSource={groupedViewData} selectionChanged={selectionChanged} initialized={initializeChart} tooltipContent="" palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries name="GDP" binding="gdp"/>
        <wjChart.FlexChartAxis wjProperty="axisX" format="d" title="Year"/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="GDP (US$ in billions)"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
