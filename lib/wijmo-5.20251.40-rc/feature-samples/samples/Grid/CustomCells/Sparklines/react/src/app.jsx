import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const initializeGrid = useEvent((flex) => {
        flex.formatItem.addHandler((s, e) => {
            if (e.panel == s.cells) {
                var item = s.rows[e.row].dataItem;
                switch (s.columns[e.col].binding) {
                    case "rating":
                        formatRatingCell(e.cell, item.rating);
                        break;
                    case "attendance":
                        formatAttendanceCell(e.cell, item.attendance);
                        break;
                    case "revenue":
                        formatRevenueCell(e.cell, item.revenue);
                        break;
                }
            }
        });
    });
    const formatRatingCell = (cell, rating) => {
        let html = '<div aria-label="rating:' + rating + ' stars">';
        for (let i = 0; i < rating; i++) {
            html += '<span class="glyphicon glyphicon-star"></span>';
        }
        html += "</div>";
        cell.innerHTML = html;
    };
    const formatAttendanceCell = (cell, data) => {
        cell.innerHTML = getSparklines(data);
    };
    const formatRevenueCell = (cell, data) => {
        cell.innerHTML = getSparkbars(data);
    };
    // generate sparklines as SVG
    const getSparklines = (data) => {
        let svg = "", min = Math.min.apply(Math, data), max = Math.max.apply(Math, data), x1 = 0, y1 = scaleY(data[0], min, max), x2, y2;
        for (let i = 1; i < data.length; i++) {
            x2 = Math.round((i / (data.length - 1)) * 100);
            y2 = scaleY(data[i], min, max);
            svg +=
                "<line x1=" +
                    x1 +
                    "% y1=" +
                    y1 +
                    "% x2=" +
                    x2 +
                    "% y2=" +
                    y2 +
                    "% />";
            x1 = x2;
            y1 = y2;
        }
        return wrapSvg(svg, "sparklines");
    };
    const getSparkbars = (data) => {
        let svg = "", min = Math.min.apply(Math, data), max = Math.max.apply(Math, data), base = Math.min(max, Math.max(min, 0)), basey = scaleY(base, min, max), w = Math.round(100 / data.length) - 2, x, y;
        for (let i = 0; i < data.length; i++) {
            x = i * Math.round(100 / data.length) + 1;
            y = scaleY(data[i], min, max);
            svg +=
                "<rect x=" +
                    x +
                    "% width=" +
                    w +
                    "% y=" +
                    Math.min(y, basey) +
                    "% height=" +
                    Math.abs(y - basey) +
                    "% />";
        }
        svg +=
            "<rect x=0% width=100% height=1 y=" + basey + "% opacity=.5 />";
        return wrapSvg(svg, "sparkbars");
    };
    const scaleY = (value, min, max) => {
        return 100 - Math.round(((value - min) / (max - min)) * 100);
    };
    const wrapSvg = (svg, title) => {
        return ('<div aria-label="' +
            title +
            '" ' +
            'style="width:100%;height:100%;box-sizing:border-box;padding:4px">' +
            '<svg width="100%" height="100%" style="stroke:currentColor;"><g>' +
            svg +
            "</g></svg></div>");
    };
    return (<main className="container-fluid">
      <wjGrid.FlexGrid isReadOnly={true} allowResizing="None" alternatingRowStep={1} initialized={initializeGrid} itemsSource={data}>
        <wjGrid.FlexGridColumn binding="rank" header="#" width={50}/>
        <wjGrid.FlexGridColumn binding="title" header="Title" width="2*"/>
        <wjGrid.FlexGridColumn binding="rating" header="Rating" width="*" align="center" cssClass="cell-rating"/>
        <wjGrid.FlexGridColumn binding="attendance" header="Attendance" width="2*" cssClass="cell-attendance"/>
        <wjGrid.FlexGridColumn binding="revenue" header="Revenue" width="2*" cssClass="cell-revenue"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
