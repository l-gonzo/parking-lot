<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-5">
                <label for="cmbLevels">Levels:</label>
                <wj-combo-box :items-source="levels" :selected-value="level" :text-changed="levelChanged" />
                <br>
                <label for="cmbLevels">Nodes/Level:</label>
                <wj-combo-box :items-source="nodesPerLevel" :selected-value="nodes" :text-changed="nodesChanged" />
                <br />
                <label></label>
                <button class="btn btn-primary" id="bind" @click="refresh">
                    Bind Tree
                </button>
                <div id="bindingMsg" v-html="bindingMsg"></div>
            </div>
            <div class="col-xs-7">
                <wj-tree-view display-member-path="header" child-items-path="items" :items-source="treeData"
                    :initialized="initTree" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { format } from "@mescius/wijmo";
import { ref } from "vue";

const levels = ref([1, 2, 3]);
const level = ref(2);
const nodesPerLevel = ref([5, 10, 20, 40]);
const nodes = ref(5);
const treeData = ref(getData(5, 2));
const bindingMsg = ref(null);
const treeView = ref(null);

function levelChanged(s) {
    level.value = s.selectedValue;
}

function nodesChanged(s) {
    nodes.value = s.selectedValue;
}

function initTree(s) {
    treeView.value = s;
}

function getData(cnt, levels) {
    var nodes = [];
    for (var i = 0; i < cnt; i++) {
        nodes.push(getNode(0, i, cnt, levels));
    }
    return nodes;
}

function getNode(level, id, cnt, levels) {
    // create parent node
    var node = {
        header: "Node " + (level + 1) + "." + (id + 1),
    };

    // create child nodes
    if (level < levels - 1) {
        node.items = [];
        for (var i = 0; i < cnt; i++) {
            node.items.push(getNode(level + 1, i, cnt, levels));
        }
    }

    // done
    return node;
}

function refresh() {
    var start = Date.now();
    treeView.value.itemsSource = getData(nodes.value, level.value);
    treeView.value.loadTree(); // force immediate refresh
    bindingMsg.value = format("Bound to <b>{cnt:no}</b> nodes in <b>{ms:n0}</b> ms.", {
        cnt: treeView.value.totalItemCount,
        ms: Date.now() - start,
    });
}
</script>

<style>
.container-fluid .wj-treeview {
    height: 350px;
    font-size: 120%;
    margin-top: 8px;
    margin-bottom: 8px;
    padding: 6px;
    background: #f0f0f0;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

.container-fluid .wj-combobox {
    width: 120px;
}

.container-fluid label {
    width: 120px;
    text-align: right;
    margin-bottom: 12px;
}

body {
    margin-bottom: 24pt;
}
</style>