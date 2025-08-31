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

import{useWjComponentBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjGrid from"@mescius/wijmo.react.grid";import*as wjcGridTransposedmultirow from"@mescius/wijmo.grid.transposedmultirow";export var TransposedMultiRowMeta={inputs:wjGrid.FlexGridMeta.inputs.concat(["layoutDefinition"]),events:wjGrid.FlexGridMeta.events.slice()};export var TransposedMultiRow=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:TransposedMultiRowMeta.inputs,events:TransposedMultiRowMeta.events,props:e,constructor:wjcGridTransposedmultirow.TransposedMultiRow}).renderResult}));