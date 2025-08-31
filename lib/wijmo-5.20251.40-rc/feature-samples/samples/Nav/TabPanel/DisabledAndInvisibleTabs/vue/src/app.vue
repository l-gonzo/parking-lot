<template>
    <div class="container-fluid">
        <wj-tab-panel>
            <wj-tab>
                <a>Africa</a>
                <div>
                    <ul>
                        <li>Algeria</li>
                        <li>Angola</li>
                        <li>Benin</li>
                        <li>Botswana</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>America</a>
                <div>
                    <ul>
                        <li>Canada</li>
                        <li>Chile</li>
                        <li>Mexico</li>
                        <li>United States</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>Asia</a>
                <div>
                    <ul>
                        <li>China</li>
                        <li>Korea</li>
                        <li>India</li>
                        <li>Japan</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab :isDisabled="isDisabled">
                <a>Europe</a>
                <div>
                    <ul>
                        <li>Austria</li>
                        <li>England</li>
                        <li>France</li>
                        <li>Germany</li>
                        <li>Netherlands</li>
                        <li>Switzerland</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab :isVisible="isVisible">
                <a>Oceania</a>
                <div>
                    <ul>
                        <li>Australia</li>
                        <li>Fiji</li>
                        <li>New Zealand</li>
                        <li>Samoa</li>
                    </ul>
                </div>
            </wj-tab>
        </wj-tab-panel>
        <div>
            <label for="disableEurope">Disable Europe</label>
            <input id="disableEurope" type="checkbox" v-model="isDisabled">
        </div>
        <div>
            <label for="showOceania">Show Oceania</label>
            <input id="showOceania" type="checkbox" v-model="isVisible">
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const isDisabled = ref(true);
const isVisible = ref(true);
</script>

<style>
.wj-tabpanes {
    padding: 12px 0;
}
</style>