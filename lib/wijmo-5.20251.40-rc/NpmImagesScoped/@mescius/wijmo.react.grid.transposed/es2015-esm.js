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

import{useWjComponentBase,useWjComponentChildBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjGrid from"@mescius/wijmo.react.grid";import*as wjcGridTransposed from"@mescius/wijmo.grid.transposed";export const TransposedGridMeta={inputs:[...wjGrid.FlexGridMeta.inputs,"autoGenerateRows","rowGroups"],events:[...wjGrid.FlexGridMeta.events]};export const TransposedGrid=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:TransposedGridMeta.inputs,events:TransposedGridMeta.events,props:e,constructor:wjcGridTransposed.TransposedGrid}).renderResult}));export const TransposedGridRowMeta={inputs:[...wjGrid.FlexGridColumnMeta.inputs,"height"],events:[...wjGrid.FlexGridColumnMeta.events]};export const TransposedGridRow=wjForwardRef((function(e,r){const s=useWjComponentChildBase({ref:r,properties:TransposedGridRowMeta.inputs,events:TransposedGridRowMeta.events,props:e,constructor:wjcGridTransposed.TransposedGridRow,needParentInstance:!1,parentProp:"_rowInfo",isParentPropArray:!0,assignedToParent:!0});return Object.assign({$_wjComponent:!0},s)}));