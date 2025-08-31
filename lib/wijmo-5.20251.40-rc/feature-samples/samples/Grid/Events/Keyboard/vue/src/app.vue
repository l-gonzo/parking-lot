<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :allowAddNew="true" :itemsSource="data" :initialized="initializeGrid"></wj-flex-grid>
        <wj-popup class="modal-content" :initialized="initPopup">
            <div class="modal-header">Deleting Row</div>
            <div class="modal-body" tabindex="-1">Do you really want to delete this row?</div>
            <div class="modal-footer">
                <button class="btn btn-primary wj-hide-ok">Yes</button>
                <button class="btn btn-default wj-hide">No</button>
            </div>
        </wj-popup>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const popup = ref(null);

function initPopup(popupref) {
    popup.value = popupref;
}

function initializeGrid(flex) {
    flex.hostElement.addEventListener(
        "keydown",
        (e) => {
            let view = flex.collectionView;
            // looking for ctrl+Delete
            if (e.ctrlKey && e.keyCode == wijmo.Key.Delete && view.currentItem) {
                // prevent the grid from getting the key
                e.preventDefault();
                // confirm row deletion
                popup.value.show(true, (sender) => {
                    // delete the row
                    if (sender.dialogResult == "wj-hide-ok") {
                        view.remove(view.currentItem);
                    }
                    // return focus to the grid
                    flex.focus();
                });
            }
        },
        true,
    );
}
</script>

<style>
.wj-flexgrid {
    height: 300px;
    margin: 10px 0;
}

body {
    margin-bottom: 24pt;
}
</style>