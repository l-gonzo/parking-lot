import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { FlexGrid } from '@mescius/wijmo.grid';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    // generate some random data
    var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','), data = [];
    for (var i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            num1: Math.random() * 5000,
            num2: Math.random() * 5000,
            num3: Math.random() * 5000,
            num4: Math.random() * 5000,
            num5: Math.random() * 5000,
        });
    }
    // default behavior: allow column reordering
    let theGrid = new FlexGrid('#theGrid', {
        itemsSource: data,
        allowPinning: 'Both',
    });
    // Add event listener for the new freeze cells button
    document.querySelector('#btnFreezeCells').addEventListener('click', freezeCells);
    function freezeCells() {
        const frozenCells = {
            top: parseInt(document.getElementById('topFreeze').value) || 0,
            bottom: parseInt(document.getElementById('bottomFreeze').value) || 0,
            left: parseInt(document.getElementById('leftFreeze').value) || 0,
            right: parseInt(document.getElementById('rightFreeze').value) || 0
        };
        // Apply the frozenCells to the grid
        theGrid.frozenCells = frozenCells;
        // Read back what was actually applied
        const appliedFrozenCells = theGrid.frozenCells;
        // Prepare the message
        const messageElement = document.getElementById('errorMsg');
        let appliedFreezeMsg = "Applied freeze: ";
        if (Object.keys(appliedFrozenCells).length === 0) {
            appliedFreezeMsg += "None";
        }
        else {
            appliedFreezeMsg += Object.entries(appliedFrozenCells)
                .map(([key, value]) => `${key}: ${value}`)
                .join(', ');
        }
        // Display the message
        messageElement.style.display = 'block';
        messageElement.style.color = 'green';
        messageElement.textContent = appliedFreezeMsg;
    }
    // Add event listeners for disabling inputs
    const inputs = {
        top: document.getElementById('topFreeze'),
        bottom: document.getElementById('bottomFreeze'),
        left: document.getElementById('leftFreeze'),
        right: document.getElementById('rightFreeze')
    };
    // Add event listener for the clear freeze cells button
    document.querySelector('#btnClearFreezeCells').addEventListener('click', clearFreezeCells);
    function clearFreezeCells() {
        theGrid.frozenCells = { top: 0, bottom: 0, left: 0, right: 0 };
        Object.values(inputs).forEach(input => input.value = '0');
        handleInputChange();
        document.getElementById('errorMsg').innerHTML = "";
    }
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
    // Attach input event listeners
    Object.values(inputs).forEach(input => {
        input.addEventListener('input', handleInputChange);
    });
    const toggleDisable = (primaryValue, secondaryElement) => {
        secondaryElement.disabled = primaryValue > 0;
    };
}
