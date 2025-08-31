<template>
  <main class="container-fluid">      
      <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Toggle Class
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <button className="btn btn-default" id="applyStyle1" @click="toggleClass">Toggle Class on Selection</button>
              </li>
              <li>
                <button className="btn btn-default" id="applyStyle4" @click="toggleClassOnHeaders">Toggle Class on Headers</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Apply & Remove Styles
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <wj-combo-box id="combo" :itemsSource="comboData" :initialized="comboInitialized">
                </wj-combo-box>
              </li>
              <li>
                <button className="btn btn-default" id="applyStyle2" @click="applyStyle">Apply</button>
              </li>
              <li>
                <button className="btn btn-default" id="removeStyle2" @click="removeStyle">Remove</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Clear Styles
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <button className="btn btn-default" id="clearAllStyles1" @click="clearRangeStyles">Clear all styles from selection</button>
              </li>
              <li>
                <button className="btn btn-default" id="clearAllStyles2" @click="clearAllStyles">Clear all styles from Grid</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
      <br/>
      <wj-flex-grid :itemsSource="data" :initialized="flexInitialized">
      </wj-flex-grid>
  </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { CellRange, CellType } from "@mescius/wijmo.grid";
import * as wjGridStyle from "@mescius/wijmo.grid.style";
import { ref } from "vue";

const data = ref(_getData());
const styleObject1 = {
            'background-color': 'yellow',
            'font-size': '18px'
        };
const styleObject2 = {
            'color': 'red'
        };
const comboData = ['Inline', 'Class-based'];
const flex = ref(null);
const flexGridStyle = ref(null);
const combo = ref(null);

function flexInitialized(flexgrid) {
    flex.value = flexgrid;
    flex.value.formatItem.addHandler((s, e) => {
        if (e.panel.cellType == CellType.RowHeader) e.cell.innerHTML = e.row.toString();
    });
    flexGridStyle.value = new wjGridStyle.FlexGridStyle(flexgrid);
}

function comboInitialized(combobox) {
    combo.value = combobox;
}

function _getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }

    return data;
}

function toggleClass() {
    flexGridStyle.value.toggleClass(flex.value.selection, "myStyle1");
}

function toggleClassOnHeaders() {
    flexGridStyle.value.toggleClass(new CellRange(0, 0, 1, 1), "myStyle1", flex.value.columnHeaders);
    flexGridStyle.value.toggleClass(new CellRange(0, 0, 4, 0), "myStyle1", flex.value.rowHeaders);
}

function applyStyle() {
    if (combo.value.selectedIndex == 0) flexGridStyle.value.applyStyle(flex.value.selection, styleObject1);
    else flexGridStyle.value.applyStyle(flex.value.selection, styleObject2, flex.value.cells, false);
}

function removeStyle() {
    flexGridStyle.value.removeStyle(flex.value.selection, styleObject1);
    flexGridStyle.value.removeStyle(flex.value.selection, styleObject2);
}

function clearAllStyles() {
    flexGridStyle.value.clearAllStyles();
}

function clearRangeStyles() {
    flexGridStyle.value.clearAllStyles(flex.value.selection);
}
</script>

<style>
.wj-flexgrid {
    height: 450px;
    margin: 6px 0;
}

.myStyle1 {
    background-color: antiquewhite !important;
    color: brown !important;
}
.myStyle2{
    background-color: aquamarine !important;
    color:blue !important;
}
</style>