import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import * as wijmo from '@mescius/wijmo';
import { ComboBox, ColorPicker } from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [content, setContent] = useState(`
    <b>Lorem Ipsum</b> is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
    industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
    scrambled it to make a type specimen book.
  `);
    const ribbon = useRef(null);
    const ribbonEl = useRef(null);
    const editor = useRef(null);
    const editorEl = useRef(null);
    const clrPicker = useRef(null);
    const bkgPicker = useRef(null);
    const selection = useRef(null);
    useEffect(() => {
        var _a, _b;
        if (localStorage.editorContent) {
            setContent(localStorage.editorContent);
        }
        if (ribbon) {
            ribbonEl.current = (_a = ribbon.current) === null || _a === void 0 ? void 0 : _a.control.hostElement;
            if (ribbonEl.current) {
                // handle button clicks
                ribbonEl.current.addEventListener('click', handleButtonClick);
                // hide/show buttons
                (_b = ribbonEl.current.querySelector('.wj-tabheaders')) === null || _b === void 0 ? void 0 : _b.addEventListener('dblclick', e => {
                    if (!wijmo.hasClass(e.target, 'wj-tabheader')) {
                        if (ribbonEl.current) {
                            wijmo.toggleClass(ribbonEl.current, 'hide-content');
                        }
                    }
                });
                setTimeout(() => {
                    // show tooltips
                    const tt = new wijmo.Tooltip();
                    const els = ribbonEl.current.querySelectorAll('[aria-label]');
                    for (let i = 0; i < els.length; i++) {
                        tt.setTooltip(els[i], els[i].getAttribute('aria-label'));
                    }
                }, 100);
            }
        }
        editorEl.current = editor.current;
        if (editorEl.current) {
            // save/restore editor selection on focus changes
            editorEl.current.addEventListener('keyup', () => selection.current = saveSelection());
            editorEl.current.addEventListener('mouseup', () => selection.current = saveSelection());
            editorEl.current.addEventListener('focus', () => restoreSelection(selection.current));
        }
    }, []);
    const handleButtonClick = (e) => {
        var _a;
        switch (e.target.id) {
            // format group
            case 'save':
                localStorage.editorContent = (_a = editorEl.current) === null || _a === void 0 ? void 0 : _a.innerHTML;
                alert('Document Saved to Local Storage.');
                break;
            case 'undo':
            case 'redo':
            case 'preview':
            case 'removeFormat':
            case 'cut':
            case 'copy':
            case 'paste':
            case 'selectAll':
                execCommand(e.target.id);
                break;
            // font group
            case 'bold':
            case 'italic':
            case 'underline':
            case 'strikethrough':
            case 'subscript':
            case 'superscript':
                execCommand(e.target.id);
                break;
            case 'click-me':
                alert('Wijmo Ribbon Sample');
        }
    };
    const saveSelection = () => {
        const sel = window.getSelection();
        return sel && sel.rangeCount ? sel.getRangeAt(0) : null;
    };
    const restoreSelection = useEvent((range) => {
        if (range) {
            const sel = window.getSelection();
            if (sel) {
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }
    });
    const showBkgPicker = (e) => {
        var _a;
        showPicker((_a = bkgPicker.current) === null || _a === void 0 ? void 0 : _a.control.hostElement, e);
    };
    const showClrPicker = (e) => {
        var _a;
        showPicker((_a = clrPicker.current) === null || _a === void 0 ? void 0 : _a.control.hostElement, e);
    };
    const showPicker = (pickerComponent, e) => {
        pickerComponent.id = e.target.id;
        wijmo.showPopup(pickerComponent, e.target, false, true, false);
        pickerComponent.focus();
    };
    const hideColorPicker = useEvent((colorPicker) => {
        if (colorPicker.hostElement.id == 'color') {
            clrChanged(colorPicker);
        }
        else {
            bkgChanged(colorPicker);
        }
        wijmo.hidePopup(colorPicker.hostElement);
    });
    const bkgChanged = useEvent((colorPicker) => {
        execCommand('backColor', colorPicker.value);
    });
    const clrChanged = useEvent((colorPicker) => {
        execCommand('foreColor', colorPicker.value);
    });
    const fontChanged = useEvent((comboBox) => {
        execCommand('fontName', comboBox.text);
    });
    const sizeChanged = useEvent((comboBox) => {
        execCommand('fontSize', comboBox.selectedIndex + 1);
    });
    const execCommand = (cmd, parm) => {
        var _a;
        (_a = editorEl.current) === null || _a === void 0 ? void 0 : _a.focus();
        document.execCommand(cmd, false, parm);
    };
    return (<div>
      <TabPanel ref={ribbon}>
        <Tab>
          <a>Format</a>
          <div>
            <div className="wj-group">
              <div className="wj-content">
                <div className="wj-column">
                  <button id="save" className="wj-btn wj-btn-large">
                    <i className="material-icons">save</i>
                    <br />
                    Save
                  </button>
                </div>
                <div className="wj-column">
                  <div className="wj-row">
                    <button id="undo" className="wj-btn" aria-label="Undo">
                      <i className="material-icons">undo</i>
                    </button>
                    <button id="redo" className="wj-btn" aria-label="Redo">
                      <i className="material-icons">redo</i>
                    </button>
                    <button id="preview" className="wj-btn" aria-label="Preview">
                      <i className="material-icons">pageview</i>
                    </button>
                    <button id="removeFormat" className="wj-btn" aria-label="Remove Format">
                      <i className="material-icons">format_clear</i>
                    </button>
                  </div>
                  <div className="wj-row">
                    <button id="cut" className="wj-btn" aria-label="Cut">
                      <i className="material-icons">&#x2702;</i>
                    </button>
                    <button id="copy" className="wj-btn" aria-label="Copy">
                      <i className="material-icons">&#xE14D;</i>
                    </button>
                    <button id="paste" className="wj-btn" aria-label="Paste">
                      <i className="material-icons">&#xE85D;</i>
                    </button>
                    <button id="selectAll" className="wj-btn" aria-label="Select All">
                      <i className="material-icons">select_all</i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="wj-header">Actions</div>
            </div>
            <div className="wj-group">
              <div className="wj-content">
                <div className="wj-row">
                  <ComboBox id="fontFace" aria-label="Font Face" itemsSource={['Arial', 'Courier New', 'Garamond', 'Tahoma', 'Times', 'Verdana', 'WingDings']} textChanged={fontChanged}/>
                  <ComboBox id="fontSize" aria-label="Font Size" itemsSource={['Very Small', 'Smaller', 'Small', 'Medium', 'Large', 'Larger', 'Very Large']} selectedIndex={3} textChanged={sizeChanged}/>
                  <ColorPicker ref={bkgPicker} style={{ display: 'none' }} lostFocus={hideColorPicker}/>
                  <button id="background" className="wj-btn" aria-label="Background Color" onClick={showBkgPicker}>
                    <i className="material-icons">format_color_fill</i>
                  </button>
                  <ColorPicker ref={clrPicker} style={{ display: 'none' }} lostFocus={hideColorPicker}/>
                  <button id="color" className="wj-btn" aria-label="Text Color" onClick={showClrPicker}>
                    <i className="material-icons">format_color_text</i>
                  </button>
                </div>
                <div className="wj-row">
                  <button id="bold" className="wj-btn" aria-label="Bold">
                    <i className="material-icons">format_bold</i>
                  </button>
                  <button id="italic" className="wj-btn" aria-label="Italic">
                    <i className="material-icons">format_italic</i>
                  </button>
                  <button id="underline" className="wj-btn" aria-label="Underline">
                    <i className="material-icons">format_underline</i>
                  </button>
                  <button id="strikethrough" className="wj-btn" aria-label="Strikethrough">
                    <i className="material-icons">format_strikethrough</i>
                  </button>
                  <button id="subscript" className="wj-btn" aria-label="Subscript">
                    <i className="material-icons">vertical_align_bottom</i>
                  </button>
                  <button id="superscript" className="wj-btn" aria-label="Superscript">
                    <i className="material-icons">vertical_align_top</i>
                  </button>
                </div>
              </div>
              <div className="wj-header">Font</div>
            </div>
          </div>
        </Tab>
        <Tab>
          <a>Custom Tab</a>
          <div>
            <div className="wj-group">
              <div className="wj-content">
                <div className="wj-column">
                  <button id="click-me" className="wj-btn wj-btn-large">
                    Click Me
                  </button>
                </div>
              </div>
              <div className="wj-header">Custom Group</div>
            </div>
          </div>
        </Tab>
      </TabPanel>
      <div className='editor' ref={editor} contentEditable dangerouslySetInnerHTML={{ __html: content }}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
