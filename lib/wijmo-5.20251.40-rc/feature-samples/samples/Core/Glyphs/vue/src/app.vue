<template>
    <div class="container-fluid">
        <table class="table table-condensed">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Glyph</th>
                    <th>Markup</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(glyph, index) in glyphs" v-bind:key="index">
                    <td>{{ glyph }}</td>
                    <td style="font-size:125%;">
                        <span v-bind:class="'wj-glyph-' + glyph"></span>
                    </td>
                    <td>
                        <code>&lt;span class="wj-glyph-{{ glyph }}"&gt;&lt;/span&gt;</code>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const glyphs = ref(["asterisk", "calendar", "check", "circle", "clipboard", "clock", "diamond", "dimension", "down", "down-left", "down-right", "drag", "file", "filter", "left", "measure", "minus", "pencil", "pin", "plus", "right", "square", "step-backward", "step-forward", "up", "up-left", "up-right"]);
</script>

