import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as chart from '@mescius/wijmo.chart';
import * as wjHierarchical from '@mescius/wijmo.react.chart.hierarchical';
import './app.css';
import { getData } from './data';
import { PropertiesTile } from './properties-tile';
const data = (() => {
    let data = getData();
    data.items.forEach((item) => item.value = 1); // add the constant 'value' property to get equal arc angles for all element panels
    return data;
})();
function App() {
    const lastSelectedEleRef = useRef(null);
    const lastSelectedEleFillColorRef = useRef('');
    const hiddenTextElementsRef = useRef([]);
    const initializedChart = useEvent((ctrl) => {
        ctrl.dataLabel.content = "{name}";
        let propTile = new PropertiesTile('#properties-tile', ctrl);
        //
        ctrl.hostElement.addEventListener('click', (e) => {
            // If a panel is clicked, visually select it
            $markSelectedPanel(e.clientX, e.clientY);
            // Perform a hit test to get a clicked panel's name then use it to set up the info panel via the ViewAdapter
            propTile.showInfo(ctrl.hitTest(e.pageX, e.pageY).item);
        });
    });
    const $markSelectedPanel = useEvent((panelX, panelY) => {
        // First, 'unselect' (restore the fill color of) the element that was selected last, if there is one
        if (lastSelectedEleRef.current && lastSelectedEleFillColorRef.current) {
            lastSelectedEleRef.current.setAttribute('fill', lastSelectedEleFillColorRef.current);
        }
        //
        // Define our selected element and check to see if it's a panel that we can fill
        let selectedElement = document.elementFromPoint(panelX, panelY);
        //
        if (selectedElement && selectedElement.hasAttribute('fill') && selectedElement.tagName === 'path') {
            // Reset the lastSelectedEle and then change the fill color of the clicked panel
            let fillColor = selectedElement.getAttribute('fill');
            lastSelectedEleRef.current = selectedElement;
            lastSelectedEleFillColorRef.current = fillColor;
            //
            let color = new wijmo.Color(fillColor);
            color.a = 1;
            selectedElement.setAttribute('fill', color.toString());
            //
            while (hiddenTextElementsRef.current.length > 0) { // if we hid any text elements in the process, reshow them
                const elem = hiddenTextElementsRef.current.pop();
                if (elem) {
                    elem.style.display = 'block';
                }
            }
        }
        else {
            if (selectedElement && selectedElement.tagName === 'text') { // super hacky way to get the right panel if a data label is clicked
                selectedElement.style.display = 'none'; // hide the data label
                hiddenTextElementsRef.current.push(selectedElement); // keep track of hidden text elements
                $markSelectedPanel(panelX, panelY); // run the method again with the data label hidden
            }
        }
        //
        return false;
    });
    return (<div className="container-fluid">
      <div style={{ position: "relative" }}>
        <div id="properties-tile"></div>
        <wjHierarchical.Sunburst innerRadius={0.3} selectionMode="Point" binding="value" bindingName={['name', 'name', 'symbol']} childItemsPath={['groups', 'items']} initialized={initializedChart} itemsSource={data.groups} palette={chart.Palettes.superhero}>
          <wjChart.FlexChartLegend position="None"/>
          <wjChart.FlexPieDataLabel position="Radial"></wjChart.FlexPieDataLabel>
        </wjHierarchical.Sunburst>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
