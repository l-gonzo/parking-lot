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

import{useWjComponentBase,useWjComponentChildBase,wjForwardRef}from"@mescius/wijmo.react.base";import{FlexChartCoreMeta,SeriesBaseMeta}from"@mescius/wijmo.react.chart";import*as wjcChartFinance from"@mescius/wijmo.chart.finance";export const FinancialChartMeta={inputs:[...FlexChartCoreMeta.inputs,"chartType","options"],events:[...FlexChartCoreMeta.events]};export const FinancialChart=wjForwardRef((function(e,t){return useWjComponentBase({ref:t,properties:FinancialChartMeta.inputs,events:FinancialChartMeta.events,props:e,constructor:wjcChartFinance.FinancialChart,customProps:{tooltipContent:(e,t)=>{e.tooltip&&(e.tooltip.content=t)},labelContent:(e,t)=>{e.dataLabel&&(e.dataLabel.content=t)}}}).renderResult}));export const FinancialChartSeriesMeta={inputs:[...SeriesBaseMeta.inputs,"chartType"],events:[...SeriesBaseMeta.events]};export const FinancialChartSeries=wjForwardRef((function(e,t){const a=useWjComponentChildBase({ref:t,properties:FinancialChartSeriesMeta.inputs,events:FinancialChartSeriesMeta.events,props:e,constructor:wjcChartFinance.FinancialSeries,needParentInstance:!1,parentProp:"series",isParentPropArray:!0,assignedToParent:!0});return Object.assign({$_wjComponent:!0},a)}));