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

import{ControlBaseMeta,useWjComponentBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjcGridGrouppanel from"@mescius/wijmo.grid.grouppanel";export var GroupPanelMeta={inputs:ControlBaseMeta.inputs.concat(["filter","grid","groupDescriptionCreator","hideGroupedColumns","maxGroups","placeholder","showDragGlyphs","ariaLabel"]),events:ControlBaseMeta.events.slice()};export var GroupPanel=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:GroupPanelMeta.inputs,events:GroupPanelMeta.events,props:e,constructor:wjcGridGrouppanel.GroupPanel}).renderResult}));