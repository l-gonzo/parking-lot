<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :allowAddNew="true" :initialized="initGrid"></wj-flex-grid>

        <wj-popup :initialized="initPopup">
            <div class="wj-dialog-header">
                Deleting Row
            </div>
            <div class="wj-dialog-body" tabindex="-1">
                Do you really want to delete this row?
            </div>
            <div class="wj-dialog-footer">
                <button class="btn btn-primary wj-hide-ok">Yes</button>
                <button class="btn btn-default wj-hide">No</button>
            </div>
        </wj-popup>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const thePopup = ref({});
const data = ref(getData());

function initPopup(popup) {
    thePopup.value = popup;
}

function initGrid(grid) {
    grid.hostElement.addEventListener(
        "keydown",
        (e) => {
            let view = grid.collectionView;
            // looking for ctrl+Delete
            if (e.ctrlKey && e.keyCode == wijmo.Key.Delete && view.currentItem) {
                // prevent the grid from getting the key
                e.preventDefault();
                // confirm row deletion
                thePopup.value.show(true, (sender) => {
                    // delete the row
                    if (sender.dialogResult == "wj-hide-ok") {
                        view.remove(view.currentItem);
                    }
                    // return focus to the grid
                    grid.focus();
                });
            }
        },
        true,
    );
}
</script>

<style>
.container-fluid .wj-flexgrid {
    height: 300px;
    margin: 10px 0;
}

body {
    margin-bottom: 24pt;
}
</style>