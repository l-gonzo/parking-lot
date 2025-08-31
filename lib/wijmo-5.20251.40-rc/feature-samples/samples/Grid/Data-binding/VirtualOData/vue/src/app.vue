<template>
    <main class="container-fluid">
        <div class="col-sm-6">
            <h4>ODataCollectionView</h4>
            <p>{{ itemCount }}</p>
            <wj-flex-grid :itemsSource="orderDetails" :isReadOnly="true" :initialized="gridInitialized"></wj-flex-grid>
        </div>
        <div class="col-sm-6">
            <h4>ODataVirtualCollectionView</h4>
            <p>{{ totalItemCount }}</p>
            <wj-flex-grid :itemsSource="virtualOrderDetails" :isReadOnly="true"
                :initialized="virtualGridInitialized"></wj-flex-grid>
        </div>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcOData from "@mescius/wijmo.odata";
import * as wjcCore from "@mescius/wijmo";
import { ref } from "vue";

const table = ref("Order_Details_Extendeds");
const orderDetails = ref(new wjcOData.ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Order_Details_Extendeds"));
const virtualOrderDetails = ref(
    new wjcOData.ODataVirtualCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Order_Details_Extendeds", {
        loaded: (sender, e) => {
            totalItemCount.value = wjcCore.format("{totalItemCount:n0} items", sender);
        },
    }),
);
const itemCount = ref("");
const totalItemCount = ref("");
const flexgrid = ref(null);

function gridInitialized(flexgridref) {
    flexgrid.value = flexgridref;
    flexgridref.formatItem.addHandler((s, e) => {
        // show row indices in row headers
        if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
            e.cell.textContent = (e.row + 1).toString();
        }
    });

    flexgridref.loadedRows.addHandler((sender, e) => {
        itemCount.value = wjcCore.format("{length:n0} items", sender.rows);
    });
}

function virtualGridInitialized(flexgridref) {
    flexgrid.value = flexgridref;
    flexgridref.formatItem.addHandler((s, e) => {
        // show row indices in row headers
        if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
            e.cell.textContent = (e.row + 1).toString();
        }
    });

    flexgridref.scrollPositionChanged.addHandler(() => {
        let rng = flexgridref.viewRange;
        virtualOrderDetails.value.setWindow(rng.row, rng.row2);
    });
}
</script>

<style>
.wj-flexgrid {
    height: 350px;
}

.wj-cell {
    border-color: #e0e0e0;
}

.wj-cell.wj-has-notes:after {
    position: absolute;
    content: "";
    width: 0;
    right: 0;
    top: -10px;
    border: 10px solid transparent;
    border-right: 10px solid red;
    opacity: 0.5;
}

.wj-cell.wj-has-notes:hover:after {
    opacity: 1;
}

body {
    margin-bottom: 24pt;
}
</style>