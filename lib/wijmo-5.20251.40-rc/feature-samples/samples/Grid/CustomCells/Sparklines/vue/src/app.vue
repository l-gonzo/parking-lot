<template>
    <main class="container-fluid">
        <wj-flex-grid :isReadOnly="true" :allowResizing="'None'" :alternatingRowStep="0" :initialized="initializeGrid"
            :itemsSource="data">
            <wj-flex-grid-column :binding="'rank'" :header="'#'" :width="50"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'title'" :header="'Title'" :width="'2*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'rating'" :header="'Rating'" :align="'center'" :cssClass="'cell-rating'"
                :width="'*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'attendance'" :header="'Attendance'" :cssClass="'cell-attendance'"
                :width="'2*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'revenue'" :header="'Revenue'" :cssClass="'cell-revenue'"
                :width="'2*'"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(_getData(200));

function initializeGrid(flex) {
    flex.formatItem.addHandler((s, e) => {
        if (e.panel == s.cells) {
            var item = s.rows[e.row].dataItem;
            switch (s.columns[e.col].binding) {
                case "rating":
                    _formatRatingCell(e.cell, item.rating);
                    break;
                case "attendance":
                    _formatAttendanceCell(e.cell, item.attendance);
                    break;
                case "revenue":
                    _formatRevenueCell(e.cell, item.revenue);
                    break;
            }
        }
    });
}

function _formatRatingCell(cell, rating) {
    let html = '<div aria-label="rating:' + rating + ' stars">';
    for (let i = 0; i < rating; i++) {
        html += '<span class="glyphicon glyphicon-star"></span>';
    }
    html += "</div>";
    cell.innerHTML = html;
}

function _formatAttendanceCell(cell, data) {
    cell.innerHTML = _getSparklines(data);
}

function _formatRevenueCell(cell, data) {
    cell.innerHTML = _getSparkbars(data);
}

function _getSparklines(data) {
    let svg = "",
        min = Math.min.apply(Math, data),
        max = Math.max.apply(Math, data),
        x1 = 0,
        y1 = _scaleY(data[0], min, max),
        x2,
        y2;
    for (let i = 1; i < data.length; i++) {
        x2 = Math.round((i / (data.length - 1)) * 100);
        y2 = _scaleY(data[i], min, max);
        svg += "<line x1=" + x1 + "% y1=" + y1 + "% x2=" + x2 + "% y2=" + y2 + "% />";
        x1 = x2;
        y1 = y2;
    }
    return _wrapSvg(svg, "sparklines");
}

function _getSparkbars(data) {
    let svg = "",
        min = Math.min.apply(Math, data),
        max = Math.max.apply(Math, data),
        base = Math.min(max, Math.max(min, 0)),
        basey = _scaleY(base, min, max),
        w = Math.round(100 / data.length) - 2,
        x,
        y;
    for (let i = 0; i < data.length; i++) {
        x = i * Math.round(100 / data.length) + 1;
        y = _scaleY(data[i], min, max);
        svg += "<rect x=" + x + "% width=" + w + "% y=" + Math.min(y, basey) + "% height=" + Math.abs(y - basey) + "% />";
    }
    svg += "<rect x=0% width=100% height=1 y=" + basey + "% opacity=.5 />";
    return _wrapSvg(svg, "sparkbars");
}

function _scaleY(value, min, max) {
    return 100 - Math.round(((value - min) / (max - min)) * 100);
}

function _wrapSvg(svg, title) {
    return '<div aria-label="' + title + '" ' + 'style="width:100%;height:100%;box-sizing:border-box;padding:4px">' + '<svg width="100%" height="100%" style="stroke:currentColor;"><g>' + svg + "</g></svg></div>";
}

function _getData() {
    return [
        {
            rank: 1,
            title: "The Wizard of Oz",
            rating: 4,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 2,
            title: "Citizen Kane",
            rating: 5,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 3,
            title: "The Godfather",
            rating: 5,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 4,
            title: "Metropolis",
            rating: 4,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 5,
            title: "Singing' in the Rain",
            rating: 2,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 6,
            title: "Casablanca",
            rating: 3,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 7,
            title: "Alien",
            rating: 5,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 8,
            title: "Vertigo",
            rating: 2,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 9,
            title: "Gone with the Wind",
            rating: 4,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
        {
            rank: 10,
            title: "Chinatown",
            rating: 2,
            attendance: _getArr(40),
            revenue: _getArr(20),
        },
    ];
}

function _getArr(len) {
    let arr = [];
    for (let i = 0; i < len; i++) {
        arr.push(Math.round(Math.random() * 100));
    }
    return arr;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

.cell-rating {
    color: gold;
}

.cell-attendance:not(.wj-state-selected):not(.wj-state-multi-selected),
.cell-revenue:not(.wj-state-selected):not(.wj-state-multi-selected) {
    color: blue;
}

body {
    margin-bottom: 20px;
}
</style>