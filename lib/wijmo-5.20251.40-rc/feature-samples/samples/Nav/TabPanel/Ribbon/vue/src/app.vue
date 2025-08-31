<template>
    <div class="container-fluid">
        <wj-tab-panel ref="ribbon">
            <wj-tab>
                <a>Format</a>
                <div>
                    <div class="wj-group">
                        <div class="wj-content">
                            <div class="wj-column">
                                <button id="save" class="wj-btn wj-btn-large">
                                    <i class="material-icons">save</i>
                                    <br />
                                    Save
                                </button>
                            </div>
                            <div class="wj-column">
                                <div class="wj-row">
                                    <button id="undo" class="wj-btn" aria-label="Undo">
                                        <i class="material-icons">undo</i>
                                    </button>
                                    <button id="redo" class="wj-btn" aria-label="Redo">
                                        <i class="material-icons">redo</i>
                                    </button>
                                    <button id="preview" class="wj-btn" aria-label="Preview">
                                        <i class="material-icons">pageview</i>
                                    </button>
                                    <button id="removeFormat" class="wj-btn" aria-label="Remove Format">
                                        <i class="material-icons">format_clear</i>
                                    </button>
                                </div>
                                <div class="wj-row">
                                    <button id="cut" class="wj-btn" aria-label="Cut">
                                        <i class="material-icons">&#x2702;</i>
                                    </button>
                                    <button id="copy" class="wj-btn" aria-label="Copy">
                                        <i class="material-icons">&#xE14D;</i>
                                    </button>
                                    <button id="paste" class="wj-btn" aria-label="Paste">
                                        <i class="material-icons">&#xE85D;</i>
                                    </button>
                                    <button id="selectAll" class="wj-btn" aria-label="Select All">
                                        <i class="material-icons">select_all</i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="wj-header">Actions</div>
                    </div>
                    <div class="wj-group">
                        <div class="wj-content">
                            <div class="wj-row">
                                <wj-combo-box id="fontFace" aria-label="Font Face"
                                    :itemsSource="['Arial', 'Courier New', 'Garamond', 'Tahoma', 'Times', 'Verdana', 'WingDings']"
                                    :textChanged="fontChanged"></wj-combo-box>
                                <wj-combo-box id="fontSize" aria-label="Font Size"
                                    :itemsSource="['Very Small', 'Smaller', 'Small', 'Medium', 'Large', 'Larger', 'Very Large']"
                                    :selectedIndex="3" :textChanged="sizeChanged"></wj-combo-box>
                                <wj-color-picker ref="bkgPicker" style="display: none"
                                    :lostFocus="hideColorPicker"></wj-color-picker>
                                <button id="background" class="wj-btn" aria-label="Background Color"
                                    @click="showBkgPicker">
                                    <i class="material-icons">format_color_fill</i>
                                </button>
                                <wj-color-picker ref="clrPicker" style="display: none"
                                    :lostFocus="hideColorPicker"></wj-color-picker>
                                <button id="color" class="wj-btn" aria-label="Text Color" @click="showClrPicker">
                                    <i class="material-icons">format_color_text</i>
                                </button>
                            </div>
                            <div class="wj-row">
                                <button id="bold" class="wj-btn" aria-label="Bold">
                                    <i class="material-icons">format_bold</i>
                                </button>
                                <button id="italic" class="wj-btn" aria-label="Italic">
                                    <i class="material-icons">format_italic</i>
                                </button>
                                <button id="underline" class="wj-btn" aria-label="Underline">
                                    <i class="material-icons">format_underline</i>
                                </button>
                                <button id="strikethrough" class="wj-btn" aria-label="Strikethrough">
                                    <i class="material-icons">format_strikethrough</i>
                                </button>
                                <button id="subscript" class="wj-btn" aria-label="Subscript">
                                    <i class="material-icons">vertical_align_bottom</i>
                                </button>
                                <button id="superscript" class="wj-btn" aria-label="Superscript">
                                    <i class="material-icons">vertical_align_top</i>
                                </button>
                            </div>
                        </div>
                        <div class="wj-header">Font</div>
                    </div>
                </div>
            </wj-tab>
            <wj-tab>
                <a>Custom Tab</a>
                <div>
                    <div class="wj-group">
                        <div class="wj-content">
                            <div class="wj-column">
                                <button id="click-me" class="wj-btn wj-btn-large">Click Me</button>
                            </div>
                        </div>
                        <div class="wj-header">Custom Group</div>
                    </div>
                </div>
            </wj-tab>
        </wj-tab-panel>
        <div ref="editor" id="editor" contenteditable="true">
            <b>Lorem Ipsum</b> is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref, onMounted } from "vue";

const ribbon = ref(null)
const editor = ref(null)
const bkgPicker = ref(null)
const clrPicker = ref(null)
const _selection = ref(null);

onMounted(function () {
    if (editor.value && ribbon.value.$el) {
        if (localStorage.editorContent) {
            editor.value.innerHTML = localStorage.editorContent;
        }

        ribbon.value.$el.querySelector(".wj-tabheaders").addEventListener("dblclick", (e) => {
            if (!wijmo.hasClass(e.target, "wj-tabheader")) {
                wijmo.toggleClass(ribbon.value.$el, "hide-content");
            }
        });

        addTooltips(ribbon.value.$el);

        ribbon.value.$el.addEventListener("click", onTabPanelClick);

        // save/restore editor selection on focus changes
        editor.value.addEventListener("keyup", () => (_selection.value = saveSelection()));
        editor.value.addEventListener("mouseup", () => (_selection.value = saveSelection()));
        editor.value.addEventListener("focus", () => restoreSelection(_selection.value));
    }
});

function showBkgPicker(e) {
    showPicker(bkgPicker.value, e);
}

function showClrPicker(e) {
    showPicker(clrPicker.value, e);
}

function showPicker(pickerComponent, e) {
    const el = pickerComponent.$el;
    el.id = e.target.id;
    wijmo.showPopup(el, e.target, false, true, false);
    el.focus();
}

function hideColorPicker(colorPicker) {
    if (colorPicker.hostElement.id == "color") {
        clrChanged(colorPicker);
    } else {
        bkgChanged(colorPicker);
    }
    wijmo.hidePopup(colorPicker.hostElement);
}

function bkgChanged(colorPicker) {
    execCommand("backColor", colorPicker.value);
}

function clrChanged(colorPicker) {
    execCommand("foreColor", colorPicker.value);
}

function fontChanged(comboBox) {
    execCommand("fontName", comboBox.text);
}

function sizeChanged(comboBox) {
    execCommand("fontSize", comboBox.selectedIndex + 1);
}

function onTabPanelClick(e) {
    switch (e.target.id) {
        // format group
        case "save":
            localStorage.editorContent = editor.value.innerHTML;
            alert("Document Saved to Local Storage.");
            break;
        case "undo":
        case "redo":
        case "preview":
        case "removeFormat":
        case "cut":
        case "copy":
        case "paste":
        case "selectAll":
            execCommand(e.target.id);
            break;

        // font group
        case "bold":
        case "italic":
        case "underline":
        case "strikethrough":
        case "subscript":
        case "superscript":
            execCommand(e.target.id);
            break;

        case "click-me":
            alert("Wijmo Ribbon Sample");
    }
}

function addTooltips(ctl) {
    const tt = new wijmo.Tooltip();
    const els = ctl.querySelectorAll("[aria-label]");
    for (let i = 0; i < els.length; i++) {
        tt.setTooltip(els[i], els[i].getAttribute("aria-label"));
    }
}

function saveSelection() {
    const sel = window.getSelection();
    return sel && sel.rangeCount ? sel.getRangeAt(0) : null;
}

function restoreSelection(range) {
    if (range) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
    }
}

function execCommand(cmd, parm) {
    editor.value.focus();
    document.execCommand(cmd, false, parm);
}
</script>

<style>
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');

.wj-tabpanel {
    max-width: 100%;
}

.wj-tabpane {
    white-space: nowrap;
    /* keep groups on a single line */
}

.wj-group {
    display: inline-block;
    border-right: 1px solid #eee;
    padding: 3px 6px 0 3px;
}

.wj-group>.wj-header {
    text-align: center;
    background: transparent;
    font-weight: normal;
    font-size: 80%;
    margin-top: 6px;
}

.wj-group>.wj-content {
    border: none;
    height: 5.5em;
    overflow: visible;
}

.wj-group .wj-column {
    display: inline-block;
    vertical-align: top;
}

.wj-group .wj-row {
    margin-bottom: 2px;
}

.wj-control .wj-group .wj-content .wj-btn {
    font-weight: normal;
    padding: 5px 12px;
}

.wj-group .wj-content .wj-btn.wj-btn-large {
    padding: 2em 1.5em;
}

.wj-group .material-icons {
    font-size: 110%;
    padding-top: 2px;
    pointer-events: none;
}

.wj-group .wj-dropdown {
    width: 10em;
    border: none;
    background: #eee;
}

/* hide ribbon content */
.wj-tabpanel.hide-content .wj-tabpanes {
    height: 0;
    transition: height linear 400ms;
}

.wj-btn,
.wj-combobox {
    margin-right: 3px;
}

#editor {
    height: 300px;
    overflow: auto;
    padding: 12px;
    background: #ffe;
    border: 1px solid #ccc;
    margin: 0 12px;
}
</style>