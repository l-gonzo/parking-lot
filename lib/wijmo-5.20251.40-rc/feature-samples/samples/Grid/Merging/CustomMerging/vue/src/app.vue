<template>
    <main class="container-fluid">
        <wj-flex-grid :initialized="onInitialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import * as wjGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

var __extends =
    (this && this.__extends) ||
    (function () {
        var extendStatics = function (d, b) {
            extendStatics =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array &&
                    function (d, b) {
                        d.__proto__ = b;
                    }) ||
                function (d, b) {
                    for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
                };
            return extendStatics(d, b);
        };
        return function (d, b) {
            extendStatics(d, b);
            function __() {
                this.constructor = d;
            }
            d.prototype =
                b === null
                    ? Object.create(b)
                    : ((__.prototype = b.prototype), new __());
        };
    })();

var CustomMergeManager = (function (_super) {
    __extends(CustomMergeManager, _super);
    function CustomMergeManager() {
        return _super.call(this) || this;
    }
    CustomMergeManager.prototype.getMergedRange = function (panel, r, c, clip) {
        if (clip === void 0) {
            clip = true;
        }
        var rng = new wjGrid.CellRange(r, c);
        for (var i = rng.col; i < panel.columns.length - 1; i++) {
            if (
                panel.getCellData(rng.row, i, true) !=
                panel.getCellData(rng.row, i + 1, true)
            )
                break;
            rng.col2 = i + 1;
        }
        for (var i = rng.col; i > 0; i--) {
            if (
                panel.getCellData(rng.row, i, true) !=
                panel.getCellData(rng.row, i - 1, true)
            )
                break;
            rng.col = i - 1;
        }
        for (var i = rng.row; i < panel.rows.length - 1; i++) {
            if (
                panel.getCellData(i, rng.col, true) !=
                panel.getCellData(i + 1, rng.col, true)
            )
                break;
            rng.row2 = i + 1;
        }
        for (var i = rng.row; i > 0; i--) {
            if (
                panel.getCellData(i, rng.col, true) !=
                panel.getCellData(i - 1, rng.col, true)
            )
                break;
            rng.row = i - 1;
        }
        return rng;
    };
    return CustomMergeManager;
})(wjGrid.MergeManager);

function onInitialized(flexGrid) {
    while (flexGrid.columns.length < 7) {
        flexGrid.columns.push(new wjGrid.Column());
    }
    while (flexGrid.rows.length < 5) {
        flexGrid.rows.push(new wjGrid.Row());
    }

    // configure the grid
    flexGrid.mergeManager = new CustomMergeManager();
    flexGrid.formatItem.addHandler(centerCell);
    flexGrid.rowHeaders.columns[0].width = 80;
    flexGrid.rows.defaultSize = 40;
    flexGrid.alternatingRowStep = 0;
    flexGrid.isReadOnly = true;

    // populate the grid
    setData(flexGrid.columnHeaders, 0, ",Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday".split(","));
    setData(flexGrid.cells, 0, "12:00,Walker,Morning Show,Morning Show,Sport,Weather,N/A,N/A".split(","));
    setData(flexGrid.cells, 1, "13:00,Today Show,Today Show,Sesame Street,Football,Market Watch,N/A,N/A".split(","));
    setData(flexGrid.cells, 2, "14:00,Today Show,Today Show,Kid Zone,Football,Soap Opera,N/A,N/A".split(","));
    setData(flexGrid.cells, 3, "15:00,News,News,News,News,News,N/A,N/A".split(","));
    setData(flexGrid.cells, 4, "16:00,News,News,News,News,News,N/A,N/A".split(","));
}

function setData(p, r, cells) {
    if (p.cellType == wjGrid.CellType.Cell) {
        p.grid.rowHeaders.setCellData(r, 0, cells[0]);
    }
    for (var i = 1; i < cells.length; i++) {
        p.setCellData(r, i - 1, cells[i]);
    }
}

function centerCell(s, e) {
    if (e.cell.children.length == 0) {
        e.cell.innerHTML = "<div>" + e.cell.innerHTML + "</div>";
        wjCore.setCss(e.cell, {
            display: "table",
            tableLayout: "fixed",
        });
        wjCore.setCss(e.cell.children[0], {
            display: "table-cell",
            textAlign: "center",
            verticalAlign: "middle",
        });
    }
}
</script>

<style>
.wj-flexgrid {
    margin-bottom: 12px;
}

body {
    margin-bottom: 24px;
}
</style>