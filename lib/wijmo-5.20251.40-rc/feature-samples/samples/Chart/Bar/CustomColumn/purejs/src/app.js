import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { getData } from './data';
import { ColumnSeries } from './ColumnSeries';
import { FlexChart, Axis, Position } from '@mescius/wijmo.chart';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    let chart = new FlexChart('#chart', {
        header: "Average Climate Chart",
        itemsSource: getData(),
        chartType: 'Column',
        bindingX: 'name',
        legend: { position: 'Bottom' },
        palette: ['rgb(253, 191, 111)', 'rgb(255, 127, 0)', 'rgb(166, 206, 227)', 'rgb(31, 120, 180)']
    });
    chart.axisY.title = 'Temperature (°F)';
    let axisY2 = new Axis(Position.Right);
    axisY2.min = 0;
    axisY2.title = 'Precipitation (inch)';
    chart.series.push(new ColumnSeries({ binding: 't', name: 'Mean Temperature', width: 1, offset: 0.5 }));
    chart.series.push(new ColumnSeries({ binding: 't2023', name: '2023 Temperature', width: 0.6, offset: -0.3 }));
    chart.series.push(new ColumnSeries({ axisY: axisY2, binding: 'p', name: 'Mean Precipitation', width: 1, offset: 0.5 }));
    chart.series.push(new ColumnSeries({ axisY: axisY2, binding: 'p2023', name: '2023 Precipitation', width: 0.6, offset: -0.3 }));
}
