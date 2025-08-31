/*!
    *
    * Wijmo Library 5.20251.40
    * https://developer.mescius.com/wijmo
    *
    * Copyright(c) MESCIUS inc. All rights reserved.
    *
    * Licensed under the End-User License Agreement For MESCIUS Wijmo Software.
    * us.sales@mescius.com
    * https://developer.mescius.com/wijmo/licensing
    *
    */

"use strict";var __importStar=this&&this.__importStar||function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.hasOwnProperty.call(e,t)&&(r[t]=e[t]);r.default=e;return r};Object.defineProperty(exports,"__esModule",{value:!0});const wijmo_react_base_1=require("wijmo/wijmo.react.base"),wjGrid=__importStar(require("wijmo/wijmo.react.grid")),wjcGridTransposed=__importStar(require("wijmo/wijmo.grid.transposed"));exports.TransposedGridMeta={inputs:[...wjGrid.FlexGridMeta.inputs,"autoGenerateRows","rowGroups"],events:[...wjGrid.FlexGridMeta.events]};exports.TransposedGrid=wijmo_react_base_1.wjForwardRef((function(e,r){return wijmo_react_base_1.useWjComponentBase({ref:r,properties:exports.TransposedGridMeta.inputs,events:exports.TransposedGridMeta.events,props:e,constructor:wjcGridTransposed.TransposedGrid}).renderResult}));exports.TransposedGridRowMeta={inputs:[...wjGrid.FlexGridColumnMeta.inputs,"height"],events:[...wjGrid.FlexGridColumnMeta.events]};exports.TransposedGridRow=wijmo_react_base_1.wjForwardRef((function(e,r){const t=wijmo_react_base_1.useWjComponentChildBase({ref:r,properties:exports.TransposedGridRowMeta.inputs,events:exports.TransposedGridRowMeta.events,props:e,constructor:wjcGridTransposed.TransposedGridRow,needParentInstance:!1,parentProp:"_rowInfo",isParentPropArray:!0,assignedToParent:!0});return Object.assign({$_wjComponent:!0},t)}));