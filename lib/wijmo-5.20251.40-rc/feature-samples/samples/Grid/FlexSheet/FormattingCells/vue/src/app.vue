<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet name="Number" :rowCount="20" :columnCount="8"></wj-sheet>
            <wj-sheet name="Date" :rowCount="20" :columnCount="8"></wj-sheet>
        </wj-flex-sheet>
        <wj-color-picker style="display:none;position:fixed;z-index:100" :initialized="colorPickerInit">
        </wj-color-picker>
        <div class="well well-lg">
            <wj-menu :header="'Format'" :value="format" :itemClicked="formatChanged">
                <wj-menu-item :value="'0'">Decimal Format</wj-menu-item>
                <wj-menu-item :value="'n2'">Number Format</wj-menu-item>
                <wj-menu-item :value="'p'">Percentage Format</wj-menu-item>
                <wj-menu-item :value="'c2'">Currency Format</wj-menu-item>
                <wj-menu-separator></wj-menu-separator>
                <wj-menu-item :value="'d'">Short Date</wj-menu-item>
                <wj-menu-item :value="'D'">Long Date</wj-menu-item>
                <wj-menu-item :value="'f'">Full Date/TIme (short time)</wj-menu-item>
                <wj-menu-item :value="'F'">Full Date/TIme (long time)</wj-menu-item>
            </wj-menu>
            <div>Font:
                <wj-combo-box style="width:120px" :itemsSource="fonts" :selectedIndex="fontIdx" displayMemberPath="name"
                    selectedValuePath="value" :isEditable="false" :selectedIndexChanged="fontChanged">
                </wj-combo-box>
                <wj-combo-box style="width:80px" :itemsSource="fontSizeList" :selectedIndex="fontSizeIdx"
                    displayMemberPath="name" selectedValuePath="value" :isEditable="false"
                    :selectedIndexChanged="fontSizeChanged">
                </wj-combo-box>
                <div class="btn-group">
                    <button type="button" v-bind:class="['btn btn-default', { active: isBold }]"
                        @click="applyBoldStyle()">
                        Bold</button>
                    <button type="button" v-bind:class="['btn btn-default', { active: isItalic }]"
                        @click="applyItalicStyle()">
                        Italic</button>
                    <button type="button" v-bind:class="['btn btn-default', { active: isUnderline }]"
                        @click="applyUnderlineStyle()">
                        Underline</button>
                </div>
            </div>
            <div>Color:
                <div class="btn-group">
                    <button type="button" class="btn btn-default" @click="showColorPicker($event, false)">
                        Fore Color</button>
                    <button type="button" class="btn btn-default" @click="showColorPicker($event, true)">
                        Fill Color</button>
                </div>Alignment:
                <div class="btn-group">
                    <button type="button" v-bind:class="['btn btn-default', { active: textAlign == 'left' }]"
                        @click="applyCellTextAlign('left')">
                        Left</button>
                    <button type="button" v-bind:class="['btn btn-default', { active: textAlign == 'center' }]"
                        @click="applyCellTextAlign('center')">
                        Center</button>
                    <button type="button" v-bind:class="['btn btn-default', { active: textAlign == 'right' }]"
                        @click="applyCellTextAlign('right')">
                        Right</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const fonts = ref([
    { name: "Arial", value: "Arial, Helvetica, sans-serif" },
    { name: "Arial Black", value: '"Arial Black", Gadget, sans-serif' },
    { name: "Comic Sans MS", value: '"Comic Sans MS", cursive, sans-serif' },
    { name: "Courier New", value: '"Courier New", Courier, monospace' },
    { name: "Georgia", value: "Georgia, serif" },
    { name: "Impact", value: "Impact, Charcoal, sans-serif" },
    { name: "Lucida Console", value: '"Lucida Console", Monaco, monospace' },
    { name: "Lucida Sans Unicode", value: '"Lucida Sans Unicode", "Lucida Grande", sans-serif' },
    { name: "Palatino Linotype", value: '"Palatino Linotype", "Book Antiqua", Palatino, serif' },
    { name: "Tahoma", value: "Tahoma, Geneva, sans-serif" },
    { name: "Segoe UI", value: '"Segoe UI", "Roboto", sans-serif' },
    { name: "Times New Roman", value: '"Times New Roman", Times, serif' },
    { name: "Trebuchet MS", value: '"Trebuchet MS", Helvetica, sans-serif' },
    { name: "Verdana", value: "Verdana, Geneva, sans-serif" },
]);
const fontSizeList = ref([
    { name: "8", value: "8px" },
    { name: "9", value: "9px" },
    { name: "10", value: "10px" },
    { name: "11", value: "11px" },
    { name: "12", value: "12px" },
    { name: "14", value: "14px" },
    { name: "16", value: "16px" },
    { name: "18", value: "18px" },
    { name: "20", value: "20px" },
    { name: "22", value: "22px" },
    { name: "24", value: "24px" },
]);
const format = ref("0");
const fontIdx = ref(0);
const fontSizeIdx = ref(5);
const isBold = ref(false);
const isItalic = ref(false);
const isUnderline = ref(false);
const textAlign = ref("left");
const _updatingSelection = ref(false);
const _applyFillColor = ref(false);
const flex = ref({});
const colorPicker = ref({});

function initializeFlexSheet(flexref) {
    flexref.deferUpdate(() => {
        for (let sheetIdx = 0; sheetIdx < flexref.sheets.length; sheetIdx++) {
            flexref.selectedSheetIndex = sheetIdx;
            let sheetName = flexref.selectedSheet.name;

            for (let colIdx = 0; colIdx < flexref.columns.length; colIdx++) {
                for (let rowIdx = 0; rowIdx < flexref.rows.length; rowIdx++) {
                    if (sheetName === "Number") {
                        flexref.setCellData(rowIdx, colIdx, colIdx + rowIdx);
                    } else {
                        let date = new Date(2015, colIdx, rowIdx + 1);
                        flexref.setCellData(rowIdx, colIdx, date);
                    }
                }
            }
        }

        flexref.selectedSheetIndex = 0;
        setTimeout(() => _updateSelection(flex.value, flexref.selection), 100);
    });

    flexref.selectionChanged.addHandler((sender, args) => {
        _updateSelection(flex.value, args.range);
    });

    flex.value = flexref;
}

function fontChanged(sender) {
    if (sender.selectedItem && !_updatingSelection.value) {
        flex.value.applyCellsStyle({ fontFamily: sender.selectedItem.value });
    }
}

function fontSizeChanged(sender) {
    if (sender.selectedItem && !_updatingSelection.value) {
        flex.value.applyCellsStyle({ fontSize: sender.selectedItem.value });
    }
}

function colorPickerInit(colorPickerref) {
    // if the browser is firefox, we should bind the blur event. (TFS #124387)
    // if the browser is IE, we should bind the focusout event. (TFS #124500)
    let blurEvt = /firefox/i.test(window.navigator.userAgent) ? "blur" : "focusout";
    // Hide the color picker control when it lost the focus.
    colorPickerref.hostElement.addEventListener(blurEvt, () => {
        setTimeout(() => {
            if (!colorPickerref.containsFocus()) {
                _applyFillColor.value = false;
                colorPickerref.hostElement.style.display = "none";
            }
        }, 0);
    });

    // Initialize the value changed event handler for the color picker control.
    colorPickerref.valueChanged.addHandler(() => {
        if (_applyFillColor.value) {
            flex.value.applyCellsStyle({ backgroundColor: colorPickerref.value });
        } else {
            flex.value.applyCellsStyle({ color: colorPickerref.value });
        }
    });

    colorPicker.value = colorPickerref;
}

function formatChanged(sender) {
    if (sender.selectedIndex >= 0) {
        flex.value.applyCellsStyle({ format: sender.selectedValue });
    }
}

// apply the text alignment for the selected cells
function applyCellTextAlign(textAlignref) {
    textAlign.value = textAlignref;
    flex.value.applyCellsStyle({ textAlign: textAlign });
}

// apply the bold font weight for the selected cells
function applyBoldStyle() {
    flex.value.applyCellsStyle({ fontWeight: isBold.value ? "none" : "bold" });
    isBold.value = !isBold.value;
}

// apply the underline text decoration for the selected cells
function applyUnderlineStyle() {
    flex.value.applyCellsStyle({ textDecoration: isUnderline.value ? "none" : "underline" });
    isUnderline.value = !isUnderline.value;
}

// apply the italic font style for the selected cells
function applyItalicStyle() {
    flex.value.applyCellsStyle({ fontStyle: isItalic.value ? "none" : "italic" });
    isItalic.value = !isItalic.value;
}

// show the color picker control.
function showColorPicker(e, isFillColor) {
    let offset = _cumulativeOffset(e.target),
        he = colorPicker.value.hostElement;

    he.style.display = "inline";
    he.style.left = offset.left + "px";
    he.style.top = offset.top - he.clientHeight - 5 + "px";
    he.focus();

    _applyFillColor.value = isFillColor;
}

// Update the selection object of the scope.
function _updateSelection(flexSheet, sel) {
    let row = flexSheet.rows[sel.row],
        rCnt = flexSheet.rows.length,
        cCnt = flexSheet.columns.length,
        fontIndex = 0,
        fontSizeIndex = 5;

    _updatingSelection.value = true;

    if (sel.row > -1 && sel.col > -1 && rCnt > 0 && cCnt > 0 && sel.col < cCnt && sel.col2 < cCnt && sel.row < rCnt && sel.row2 < rCnt) {
        let cellContent = flexSheet.getCellData(sel.row, sel.col, false),
            cellStyle = flexSheet.selectedSheet.getCellStyle(sel.row, sel.col),
            cellFormat = null;

        if (cellStyle) {
            fontIndex = _checkFontfamily(cellStyle.fontFamily);
            fontSizeIndex = _checkFontSize(cellStyle.fontSize);
            cellFormat = cellStyle.format;
        }

        let fmt;
        if (!!cellFormat) {
            fmt = cellFormat;
        } else {
            if (wijmo.isInt(cellContent)) {
                fmt = "0";
            } else if (wijmo.isNumber(cellContent)) {
                fmt = "n2";
            } else if (wijmo.isDate(cellContent)) {
                fmt = "d";
            }
        }

        fontIdx.value = fontIndex;
        fontSizeIdx.value = fontSizeIndex;
        format.value = fmt;

        let state = flexSheet.getSelectionFormatState();
        isBold.value = state.isBold;
        isItalic.value = state.isItalic;
        isUnderline.value = state.isUnderline;
        textAlign.value = state.textAlign;
    }

    _updatingSelection.value = false;
}

// check font family for the font name combobox of the ribbon.
function _checkFontfamily(fontFamily) {
    let fontList = fonts.value;

    if (!fontFamily) {
        return 0;
    }

    for (let fontIndex = 0; fontIndex < fontList.length; fontIndex++) {
        let font = fontList[fontIndex];
        if (font.name === fontFamily || font.value === fontFamily) {
            return fontIndex;
        }
    }

    return 0;
}

// check font size for the font size combobox of the ribbon.
function _checkFontSize(fontSize) {
    let sizeList = fontSizeList.value;

    if (fontSize == null) {
        return 5;
    }

    for (let index = 0; index < sizeList.length; index++) {
        let size = sizeList[index];
        if (size.value === fontSize || size.name === fontSize) {
            return index;
        }
    }

    return 5;
}
// Get the absolute position of the dom element.
function _cumulativeOffset(element) {
    let top = 0,
        left = 0,
        scrollTop = 0,
        scrollLeft = 0;

    do {
        top += element.offsetTop || 0;
        left += element.offsetLeft || 0;
        scrollTop += element.scrollTop || 0;
        scrollLeft += element.scrollLeft || 0;
        element = element.offsetParent;
    } while (element && !(element instanceof HTMLBodyElement));

    scrollTop += document.body.scrollTop || document.documentElement.scrollTop;
    scrollLeft += document.body.scrollLeft || document.documentElement.scrollLeft;

    return {
        top: top - scrollTop,
        left: left - scrollLeft,
    };
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>