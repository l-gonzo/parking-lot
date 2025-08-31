<template>
	<main class="container-fluid">
		<div class="flex-grow-0">
      <div id="freezeControls">
        <h2 class="text-center">Grid Freeze Cells API</h2>
        <div class="inputs">
          <div class="inputRow">
            <div class="ctrl">
              <label for="topFreeze" class="form-label">Freeze Rows (Top):</label>
              <input v-model.number="topFreeze" type="number" id="topFreeze" min="0" value="0" class="form-control"
                @change="handleInputChange" />
            </div>
            <div class="ctrl">
              <label for="bottomFreeze" class="form-label">Freeze Rows (Bottom):</label>
              <input v-model.number="bottomFreeze" type="number" id="bottomFreeze" min="0" value="0" class="form-control"
                @change="handleInputChange" />
            </div>
          </div>
          <div class="inputRow">
            <div class="ctrl">
              <label for="leftFreeze" class="form-label">Freeze Columns (Left):</label>
              <input v-model.number="leftFreeze" type="number" id="leftFreeze" min="0" value="0" class="form-control"
                @change="handleInputChange" />
            </div>
            <div class="ctrl">
              <label for="rightFreeze" class="form-label">Freeze Columns (Right):</label>
              <input v-model.number="rightFreeze" type="number" id="rightFreeze" min="0" value="0" class="form-control"
                @change="handleInputChange" />
            </div>
          </div>
        </div>
        <div class="d-grid gap-2 freezeBtns">
          <button type="button" class="btn btn-primary" id="btnFreezeCells" @click="freezeCells">Apply Freeze</button>
          <button type="button" class="btn btn-primary" id="btnClearFreezeCells" @click="clearFreezeCells">Clear Freeze</button>
        </div>
        <p id="errorMsg" class="text-center">{{ errorMessage }}</p>
      </div>
    </div>
		<div class="row flex-grow-1">
			<div class="col-12">
				<wj-flex-grid id="sample-grid" :allowPinning="'Both'" :itemsSource="data"
				:initialized="gridInitialized">
				</wj-flex-grid>
			</div>
		</div>
	</main>
</template>

<script setup>
import { ref, onMounted } from "vue";

const data = ref(_getData());
const inputs = ref({});
const grid = ref(null);

onMounted(function () {
    inputs.value = {
        top: document.getElementById("topFreeze"),
        bottom: document.getElementById("bottomFreeze"),
        left: document.getElementById("leftFreeze"),
        right: document.getElementById("rightFreeze"),
    };
    Object.values(inputs.value).forEach((input) => (input.value = "0"));
});

function gridInitialized(ctl) {
    grid.value = ctl;
}

function freezeCells() {
    const frozenCells = {
        top: parseInt(document.getElementById("topFreeze").value) || 0,
        bottom: parseInt(document.getElementById("bottomFreeze").value) || 0,
        left: parseInt(document.getElementById("leftFreeze").value) || 0,
        right: parseInt(document.getElementById("rightFreeze").value) || 0,
    };

    // Apply the frozenCells to the grid
    grid.value.frozenCells = frozenCells;
    // Read back what was actually applied
    const appliedFrozenCells = grid.value.frozenCells;

    // Prepare the message
    const messageElement = document.getElementById("errorMsg");
    let appliedFreezeMsg = "Applied freeze: ";

    if (Object.keys(appliedFrozenCells).length === 0) {
        appliedFreezeMsg += "None";
    } else {
        appliedFreezeMsg += Object.entries(appliedFrozenCells)
            .map(([key, value]) => `${key}: ${value}`)
            .join(", ");
    }

    // Display the message
    messageElement.style.display = "block";
    messageElement.style.color = "green";
    messageElement.textContent = appliedFreezeMsg;
}

function clearFreezeCells() {
    grid.value.frozenCells = { top: 0, bottom: 0, left: 0, right: 0 };
    Object.values(inputs.value).forEach((input) => (input.value = "0"));
    handleInputChange(topFreeze, bottomFreeze, leftFreeze, rightFreeze);
    document.getElementById("errorMsg").innerHTML = "";
}

function handleInputChange() {
    const topValue = parseInt(inputs.value.top.value, 10) || 0;
    const bottomValue = parseInt(inputs.value.bottom.value, 10) || 0;
    const leftValue = parseInt(inputs.value.left.value, 10) || 0;
    const rightValue = parseInt(inputs.value.right.value, 10) || 0;

    toggleDisable(topValue, inputs.value.bottom);
    toggleDisable(bottomValue, inputs.value.top);
    toggleDisable(leftValue, inputs.value.right);
    toggleDisable(rightValue, inputs.value.left);
}

function toggleDisable(primaryValue, secondaryElement) {
    secondaryElement.disabled = primaryValue > 0;
}

function _getData() {
    // generate some random data
    var countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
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
    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 400px;
    max-width: 1000px;
    margin: 10px 0;
}

/* style frozen cells */
.wj-cell.wj-frozen:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected),
.wj-cell.wj-frozen.wj-alt:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected) {
    background: rgb(255, 255, 125);
}

html,
body {
    height: 800px;
    margin: 0;
    padding: 0;
    overflow: hidden;
}

.container-fluid {
    height: 100vh;
    display: flex;
    flex-direction: column;
    padding: 15px;
    box-sizing: border-box;
    overflow: hidden;
    margin: 0px 10px
}

#freezeControls {
    max-width:1000px;
    background-color: #f8f9fa;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 20px;
    margin-bottom: 15px;
}

#freezeControls h2 {
    color: #007bff;
    margin-bottom: 20px;
}

.control-group {
    margin-bottom: 15px;
}

#errorMsg {
    color: #dc3545;
    font-weight: bold;
    margin-top: 10px;
}

.grid-container {
    flex-grow: 1;
    min-height: 0;
    /* Important for Firefox */
    display: flex;
    flex-direction: column;
}

.inputRow{
    display: flex;
    justify-content: space-between;
}

.ctrl{
    width: 100%;
    margin: 0px 10px;
}

.freezeBtns button{
    margin: 10px
}

.flex-container {
    display: flex;
}
</style>