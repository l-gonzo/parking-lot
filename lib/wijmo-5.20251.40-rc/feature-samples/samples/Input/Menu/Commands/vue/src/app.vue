<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="currentTax">Current Tax</label>
            <wj-input-number id="currentTax" :format="'p2'" :min="0" :max="1" :step="0.025" :value="tax"
                :valueChanged="valueChanged">
            </wj-input-number>
        </div>
        <div class="form-group">
            <label for="changeTax">Change Tax</label>
            <wj-menu id="changeTax" :header="'Tax Commands'">
                <wj-menu-item :cmd="command" :cmdParam="0.50">Increment by 50%</wj-menu-item>
                <wj-menu-item :cmd="command" :cmdParam="0.25">Increment by 25%</wj-menu-item>
                <wj-menu-item :cmd="command" :cmdParam="0.05">Increment by 5%</wj-menu-item>
                <wj-menu-separator></wj-menu-separator>
                <wj-menu-item :cmd="command" :cmdParam="-0.05">Decrement by 5%</wj-menu-item>
                <wj-menu-item :cmd="command" :cmdParam="-0.25">Decrement by 25%</wj-menu-item>
                <wj-menu-item :cmd="command" :cmdParam="-0.50">Decrement by 50%</wj-menu-item>
            </wj-menu>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const tax = ref(0.0825);
const command = ref({
    // execute the command
    executeCommand: (arg) => {
        arg = wijmo.changeType(arg, wijmo.DataType.Number, null);
        if (wijmo.isNumber(arg)) {
            tax.value += arg;
        }
    },
    // check if a command can be executed
    canExecuteCommand: (arg) => {
        arg = wijmo.changeType(arg, wijmo.DataType.Number, null);
        if (wijmo.isNumber(arg)) {
            let val = tax.value + arg;
            return val >= 0 && val <= 1;
        }
        return false;
    },
});

function valueChanged(sender) {
    tax.value = sender.value;
}
</script>

<style>
label {
    width: 120px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 24pt;
}
</style>