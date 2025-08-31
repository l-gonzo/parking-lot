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

import{useWjComponentBase,wjForwardRef}from"@mescius/wijmo.react.base";import{FlexChartBaseMeta,FlexPieMeta}from"@mescius/wijmo.react.chart";import*as wjcChartHierarchical from"@mescius/wijmo.chart.hierarchical";export var SunburstMeta={inputs:FlexPieMeta.inputs.concat(["bindingName","childItemsPath"]),events:FlexPieMeta.events.slice()};export var Sunburst=wjForwardRef((function(e,t){return useWjComponentBase({ref:t,properties:SunburstMeta.inputs,events:SunburstMeta.events,props:e,constructor:wjcChartHierarchical.Sunburst,customProps:{tooltipContent:function(e,t){e.tooltip&&(e.tooltip.content=t)},labelContent:function(e,t){e.dataLabel&&(e.dataLabel.content=t)}}}).renderResult}));export var TreeMapMeta={inputs:FlexChartBaseMeta.inputs.concat(["binding","bindingName","childItemsPath","dataLabel","maxDepth","palette","selectionMode","type","tooltip"]),events:FlexChartBaseMeta.events.slice()};export var TreeMap=wjForwardRef((function(e,t){return useWjComponentBase({ref:t,properties:TreeMapMeta.inputs,events:TreeMapMeta.events,props:e,constructor:wjcChartHierarchical.TreeMap}).renderResult}));