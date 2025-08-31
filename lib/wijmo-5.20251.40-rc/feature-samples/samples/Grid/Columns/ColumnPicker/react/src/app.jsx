import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { showPopup, hidePopup, hasClass, contains, closest, createElement, getElement, removeChild } from '@mescius/wijmo';
import { ListBox } from '@mescius/wijmo.react.input';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [isDragEnabled, setIsDragEnabled] = useState(false);
    const flexRef = useRef(null);
    const columnPicker = useRef(null);
    const dragSrc = useRef(null);
    const dragDst = useRef(null);
    useEffect(() => {
        if (columnPicker.current) {
            columnPicker.current.formatItem.addHandler((s, e) => {
                handleEnableDragItem(e.item, isDragEnabled);
            });
        }
    }, [isDragEnabled]);
    const initializedGrid = useEvent((flex) => {
        flexRef.current = flex;
        flex.formatItem.addHandler((s, e) => {
            if (e.panel == s.topLeftCells) {
                e.cell.innerHTML = '<span class="column-picker-icon glyphicon glyphicon-cog"></span>';
            }
        });
        // show the column picker when the user clicks the top-left cell
        let ref = flex.hostElement.querySelector(".wj-topleft");
        ref.addEventListener("mousedown", (e) => {
            if (hasClass(e.target, "column-picker-icon")) {
                let host = columnPicker.current.hostElement;
                if (!host.offsetHeight) {
                    showPopup(host, ref, false, true, false);
                    columnPicker.current.focus();
                }
                else {
                    hidePopup(host, true, true);
                    flex.focus();
                }
                columnPicker.current.focus();
                e.preventDefault();
            }
        });
        // work around Safari/IOS bug (TFS 321525, 361500, 402670)
        // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
        window.addEventListener('touchstart', (e) => {
            let host = columnPicker.current.hostElement;
            if (!contains(host, e.target) && !closest(e.target, '.wj-flexgrid')) {
                hidePopup(host, true, true);
            }
        });
    });
    const initializedPicker = useEvent((picker) => {
        const host = picker.hostElement;
        host.addEventListener('dragstart', handleDragStart);
        host.addEventListener('dragover', handleDragOver);
        host.addEventListener('drop', handleDrop);
        host.addEventListener('dragend', handleDragEnd);
        columnPicker.current = picker;
        columnPicker.current.itemsSource = flexRef.current.columns;
        columnPicker.current.checkedMemberPath = 'visible';
        columnPicker.current.displayMemberPath = 'header';
        columnPicker.current.lostFocus.addHandler(() => {
            hidePopup(columnPicker.current.hostElement);
        });
        columnPicker.current.formatItem.addHandler((s, e) => {
            handleEnableDragItem(e.item, isDragEnabled);
        });
    });
    const hanndleSaveLayoutClick = () => {
        localStorage.setItem("myLayout", flexRef.current.columnLayout);
    };
    const handleLoadLayoutClick = () => {
        let layout = localStorage.getItem("myLayout");
        if (layout) {
            flexRef.current.columnLayout = layout;
        }
    };
    const handleDragStart = (e) => {
        dragSrc.current = closest(e.target, '.wj-listbox-item');
        if (dragSrc.current && e.dataTransfer) {
            e.dataTransfer.setData('text', dragSrc.current.innerHTML);
            e.dataTransfer.effectAllowed = 'move';
        }
    };
    const handleDragOver = (e) => {
        const dragOver = closest(e.target, '.wj-listbox-item');
        if (dragDst.current && dragDst.current !== dragOver) {
            removeDropMarker();
        }
        if (dragOver && dragOver !== dragSrc.current) {
            e.preventDefault();
            if (dragSrc.current && e.dataTransfer) {
                e.dataTransfer.dropEffect = 'move';
                dragDst.current = dragOver;
                const src = getElementIndex(dragSrc.current);
                const dst = getElementIndex(dragDst.current);
                removeDropMarker();
                addDropMarker(dst > src);
            }
        }
        else {
            dragDst.current = null;
        }
    };
    const handleDrop = (e) => {
        if (dragSrc.current && dragDst.current) {
            e.preventDefault();
            const src = getElementIndex(dragSrc.current);
            const dst = getElementIndex(dragDst.current);
            flexRef.current.columns.moveElement(src, dst);
        }
    };
    const handleDragEnd = () => {
        dragSrc.current = null;
        dragDst.current = null;
        removeDropMarker();
    };
    const handleEnableDrag = (e) => {
        const element = e.target;
        setIsDragEnabled(element.checked);
    };
    const handleEnableDragItem = (item, enabled) => {
        item.setAttribute('draggable', enabled.toString());
    };
    const getElementIndex = (element) => {
        const parent = element.parentElement;
        const siblings = Array.prototype.slice.call(parent ? parent.children : []);
        return siblings.indexOf(element);
    };
    const removeDropMarker = () => {
        removeChild(getElement('.drop-marker'));
    };
    const addDropMarker = (isAfterPos) => {
        if (dragDst.current) {
            const itemsGap = 10;
            const width = 6;
            const margin = itemsGap / width;
            const height = dragDst.current.clientHeight;
            const topPos = dragDst.current.offsetTop;
            const leftPos = isAfterPos
                ? (dragDst.current.offsetLeft + dragDst.current.clientWidth + margin)
                : (dragDst.current.offsetLeft - itemsGap + margin);
            const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
            const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
            createElement(html, columnPicker.current.hostElement);
        }
    };
    return (<div>
      <main className="container-fluid">
        <FlexGrid initialized={initializedGrid} itemsSource={data}/>
        <div className="column-picker-div">
          <ListBox className="column-picker" initialized={initializedPicker}/>
        </div>
        <div className="checkbox">
          <label>
            <input onClick={handleEnableDrag} type="checkbox"/> Enable drag-and-drop
          </label>
        </div>
        <p>
          You can use the grid's
          <b> columnLayout </b> property to allow users
          to save and restore column layouts. Click the buttons below
          to see how this works:
        </p>
        <button className="btn btn-default" onClick={hanndleSaveLayoutClick}>Save Layout</button>
        <button className="btn btn-default" onClick={handleLoadLayoutClick}>Restore Layout</button>
      </main>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
