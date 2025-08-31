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

var __assign=this&&this.__assign||function(){return(__assign=Object.assign||function(r){for(var e,s=1,n=arguments.length;s<n;s++){e=arguments[s];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o])}return r}).apply(this,arguments)};import{useWjComponentBase,useWjComponentChildBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjGrid from"@mescius/wijmo.react.grid";import*as wjcGridTransposed from"@mescius/wijmo.grid.transposed";export var TransposedGridMeta={inputs:wjGrid.FlexGridMeta.inputs.concat(["autoGenerateRows","rowGroups"]),events:wjGrid.FlexGridMeta.events.slice()};export var TransposedGrid=wjForwardRef((function(r,e){return useWjComponentBase({ref:e,properties:TransposedGridMeta.inputs,events:TransposedGridMeta.events,props:r,constructor:wjcGridTransposed.TransposedGrid}).renderResult}));export var TransposedGridRowMeta={inputs:wjGrid.FlexGridColumnMeta.inputs.concat(["height"]),events:wjGrid.FlexGridColumnMeta.events.slice()};export var TransposedGridRow=wjForwardRef((function(r,e){var s=useWjComponentChildBase({ref:e,properties:TransposedGridRowMeta.inputs,events:TransposedGridRowMeta.events,props:r,constructor:wjcGridTransposed.TransposedGridRow,needParentInstance:!1,parentProp:"_rowInfo",isParentPropArray:!0,assignedToParent:!0});return __assign({$_wjComponent:!0},s)}));