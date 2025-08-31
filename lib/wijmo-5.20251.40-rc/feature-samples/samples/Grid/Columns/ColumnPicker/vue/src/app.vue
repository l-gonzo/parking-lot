<template>
	<main class="container-fluid">
		<wj-flex-grid :itemsSource="data" :initialized="initializedGrid"></wj-flex-grid>
		<div style="display:none">
			<wj-list-box class="column-picker" :initialized="initializedPicker"></wj-list-box>
		</div>

		<div class="checkbox">
			<label>
				<input v-on:click="enableDrag" type="checkbox"> Enable drag-and-drop
			</label>
		</div>

		<p>
			You can use the grid's
			<b>columnLayout</b> property to allow users
			to save and restore column layouts. Click the buttons below
			to see how this works:
		</p>
		<button v-on:click="saveLayout" class="btn btn-default">Save Layout</button>
		<button v-on:click="loadLayout" class="btn btn-default">Restore Layout</button>
	</main>
</template>

<script setup>
import { showPopup, hidePopup, hasClass, contains, closest, createElement, getElement, removeChild } from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const isDragEnabled = ref(false);
const dragSrc = ref(null);
const dragDst = ref(null);
const flex = ref(null);
const columnPicker = ref(null);

onMounted(function () {
    if (flex.value) {
        columnPicker.value.itemsSource = flex.value.columns;
        columnPicker.value.checkedMemberPath = "visible";
        columnPicker.value.displayMemberPath = "header";
        columnPicker.value.lostFocus.addHandler(() => {
            hidePopup(columnPicker.value.hostElement);
        });
        columnPicker.value.formatItem.addHandler((s, e) => {
            _enableDragItem(e.item, isDragEnabled.value);
        });
        const host = columnPicker.value.hostElement;
        host.addEventListener("dragstart", handleDragStart);
        host.addEventListener("dragover", handleDragOver);
        host.addEventListener("drop", handleDrop);
        host.addEventListener("dragend", handleDragEnd);
    }
});

function saveLayout() {
    localStorage.setItem("myLayout", flex.value.columnLayout);
}

function loadLayout() {
    let layout = localStorage.getItem("myLayout");
    if (layout) {
        flex.value.columnLayout = layout;
    }
}

function initializedPicker(picker) {
    columnPicker.value = picker;
}

function initializedGrid(ctl) {
    flex.value = ctl;
    flex.value.formatItem.addHandler((s, e) => {
        if (e.panel == s.topLeftCells) {
            e.cell.innerHTML = '<span class="column-picker-icon glyphicon glyphicon-cog"></span>';
        }
    });

    // show the column picker when the user clicks the top-left cell
    let ref = flex.value.hostElement.querySelector(".wj-topleft");
    ref.addEventListener("mousedown", (e) => {
        if (hasClass(e.target, "column-picker-icon")) {
            let host = columnPicker.value.hostElement;
            if (!host.offsetHeight) {
                showPopup(host, ref, false, true, false);
                columnPicker.value.focus();
            } else {
                hidePopup(host, true, true);
                flex.value.focus();
            }
            e.preventDefault();
        }
    });

    // work around Safari/IOS bug (TFS 321525, 361500, 402670)
    // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
    window.addEventListener("touchstart", (e) => {
        let host = columnPicker.value.hostElement;
        if (!contains(host, e.target) && !closest(e.target, ".wj-flexgrid")) {
            hidePopup(host, true, true);
        }
    });
}

function handleDragStart(e) {
    dragSrc.value = closest(e.target, ".wj-listbox-item");
    if (dragSrc.value) {
        e.dataTransfer.setData("text", dragSrc.value.innerHTML);
        e.dataTransfer.effectAllowed = "move";
    }
}

function handleDragOver(e) {
    const dragOver = closest(e.target, ".wj-listbox-item");
    if (dragDst.value && dragDst.value !== dragOver) {
        _removeDropMarker();
    }
    if (dragOver && dragOver !== dragSrc.value) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";

        dragDst.value = dragOver;

        const src = _getElementIndex(dragSrc.value);
        const dst = _getElementIndex(dragDst.value);
        _removeDropMarker();
        _addDropMarker(dst > src);
    } else {
        dragDst.value = null;
    }
}

function handleDrop(e) {
    if (dragSrc.value && dragDst.value) {
        e.preventDefault();
        const src = _getElementIndex(dragSrc.value);
        const dst = _getElementIndex(dragDst.value);
        flex.value.columns.moveElement(src, dst);
    }
}

function handleDragEnd(e) {
    dragSrc.value = null;
    dragDst.value = null;
    _removeDropMarker();
}

function enableDrag(e) {
    const element = e.target;
    isDragEnabled.value = element.checked;
    const host = columnPicker.value.hostElement;
    const items = host.getElementsByClassName("wj-listbox-item");
    for (let i = 0; i < items.length; i++) {
        _enableDragItem(items[i], isDragEnabled.value);
    }
}

function _enableDragItem(item, enabled) {
    item.setAttribute("draggable", enabled.toString());
}

function _getElementIndex(element) {
    const parent = element.parentElement;
    const siblings = Array.prototype.slice.call(parent.children);
    return siblings.indexOf(element);
}

function _removeDropMarker() {
    removeChild(getElement(".drop-marker"));
}

function _addDropMarker(isAfterPos) {
    const itemsGap = 10;
    const width = 6;
    const margin = itemsGap / width;
    const height = dragDst.value.clientHeight;
    const topPos = dragDst.value.offsetTop;
    const leftPos = isAfterPos ? dragDst.value.offsetLeft + dragDst.value.clientWidth + margin : dragDst.value.offsetLeft - itemsGap + margin;
    const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
    const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
    createElement(html, columnPicker.value.hostElement);
}
</script>

<style>
.wj-flexgrid {
	max-height: 300px;
	margin: 10px 0;
}

.column-picker-icon {
	cursor: pointer;
	color: #FF8754;
	margin: 3px;
}

.wj-listbox.column-picker {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	grid-gap: 0 10px;
	columns: 4;
	/* IE fallback */
	padding: 12px;
	margin-left: 12px;
	margin-top: 26px;
	box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

body .wj-listbox .wj-listbox-item>label {
	margin: 0 0 3px 0;
}

.wj-listbox .wj-listbox-item.wj-state-selected {
	background: transparent;
	color: inherit;
}

.wj-listbox .wj-listbox-item:hover {
	background: rgba(0, 0, 0, .05);
}

.wj-listbox .drop-marker {
	position: absolute;
	background: #0085c7;
	opacity: 0.5;
	pointer-events: none;
	z-index: 1000;
}
</style>