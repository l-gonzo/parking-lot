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

import{ControlBaseMeta,useWjComponentBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjcGridSearch from"@mescius/wijmo.grid.search";export const FlexGridSearchMeta={inputs:[...ControlBaseMeta.inputs,"cssMatch","delay","grid","placeholder","searchAllColumns","text","ariaLabelledBy","isSubmitOnChange"],events:[...ControlBaseMeta.events]};export const FlexGridSearch=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:FlexGridSearchMeta.inputs,events:FlexGridSearchMeta.events,props:e,constructor:wjcGridSearch.FlexGridSearch}).renderResult}));