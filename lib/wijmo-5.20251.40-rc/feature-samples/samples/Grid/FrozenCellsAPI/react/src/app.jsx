import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import ReactDOM from "react-dom/client";
import React, { useEffect, useRef, useState } from "react";
import useEvent from "react-use-event-hook";
import * as wjGrid from "@mescius/wijmo.react.grid";
import "./app.css";
import { data } from "./data";
function App() {
    const grid = useRef(null);
    const [inputs, setInputs] = useState({
        top: null,
        bottom: null,
        left: null,
        right: null,
    });
    useEffect(() => {
        setInputs({
            top: document.getElementById("topFreeze"),
            bottom: document.getElementById("bottomFreeze"),
            left: document.getElementById("leftFreeze"),
            right: document.getElementById("rightFreeze"),
        });
    }, []);
    const gridInitialized = useEvent((ctl) => {
        grid.current = ctl;
    });
    const freezeCells = () => {
        const frozenCells = {
            top: parseInt(document.getElementById("topFreeze").value) || 0,
            bottom: parseInt(document.getElementById("bottomFreeze").value) || 0,
            left: parseInt(document.getElementById("leftFreeze").value) || 0,
            right: parseInt(document.getElementById("rightFreeze").value) || 0,
        };
        // Apply the frozenCells to the grid
        grid.current.frozenCells = frozenCells;
        // Read back what was actually applied
        const appliedFrozenCells = grid.current.frozenCells;
        // Prepare the message
        const messageElement = document.getElementById("errorMsg");
        let appliedFreezeMsg = "Applied freeze: ";
        if (Object.keys(appliedFrozenCells).length === 0) {
            appliedFreezeMsg += "None";
        }
        else {
            appliedFreezeMsg += Object
                .entries(appliedFrozenCells)
                .map(([key, value]) => `${key}: ${value}`)
                .join(", ");
        }
        // Display the message
        messageElement.style.display = "block";
        messageElement.style.color = "green";
        messageElement.textContent = appliedFreezeMsg;
    };
    const clearFreezeCells = () => {
        grid.current.frozenCells = { top: 0, bottom: 0, left: 0, right: 0 };
        Object.values(inputs).forEach((input) => (input.value = "0"));
        handleInputChange();
        document.getElementById("errorMsg").innerHTML = "";
    };
    const handleInputChange = () => {
        const topValue = parseInt(inputs.top.value, 10) || 0;
        const bottomValue = parseInt(inputs.bottom.value, 10) || 0;
        const leftValue = parseInt(inputs.left.value, 10) || 0;
        const rightValue = parseInt(inputs.right.value, 10) || 0;
        toggleDisable(topValue, inputs.bottom);
        toggleDisable(bottomValue, inputs.top);
        toggleDisable(leftValue, inputs.right);
        toggleDisable(rightValue, inputs.left);
    };
    const toggleDisable = (primaryValue, secondaryElement) => {
        secondaryElement.disabled = primaryValue > 0;
    };
    return (<main className="container-fluid">
      <div className="flex-grow-0">
        <div id="freezeControls">
          <h2 className="text-center">Grid Freeze Cells API</h2>
          <div className="inputs">
            <div className="inputRow">
              <div className="ctrl">
                <label htmlFor="topFreeze" className="form-label">
                  Freeze Rows (Top):
                </label>
                <input type="number" id="topFreeze" min="0" defaultValue="0" className="form-control" onChange={handleInputChange}/>
              </div>
              <div className="ctrl">
                <label htmlFor="bottomFreeze" className="form-label">
                  Freeze Rows (Bottom):
                </label>
                <input type="number" id="bottomFreeze" min="0" defaultValue="0" className="form-control" onChange={handleInputChange}/>
              </div>
            </div>
            <div className="inputRow">
              <div className="ctrl">
                <label htmlFor="leftFreeze" className="form-label">
                  Freeze Columns (Left):
                </label>
                <input type="number" id="leftFreeze" min="0" defaultValue="0" className="form-control" onChange={handleInputChange}/>
              </div>
              <div className="ctrl">
                <label htmlFor="rightFreeze" className="form-label">
                  Freeze Columns (Right):
                </label>
                <input type="number" id="rightFreeze" min="0" defaultValue="0" className="form-control" onChange={handleInputChange}/>
              </div>
            </div>
          </div>
          <div className="d-grid gap-2 freezeBtns">
            <button type="button" className="btn btn-primary" id="btnFreezeCells" onClick={freezeCells}>
              Apply Freeze
            </button>
            <button type="button" className="btn btn-primary" id="btnClearFreezeCells" onClick={clearFreezeCells}>
              Clear Freeze
            </button>
          </div>
          <p id="errorMsg" className="text-center"></p>
        </div>
      </div>
      <div className="row flex-grow-1">
        <div className="col-12">
          <wjGrid.FlexGrid id="sample-grid" allowPinning="Both" itemsSource={data} initialized={gridInitialized}/>
        </div>
      </div>
    </main>);
}
const container = document.getElementById("app");
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
