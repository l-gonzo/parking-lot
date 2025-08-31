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

import{useWjComponentChildBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjcGridFilter from"@mescius/wijmo.grid.filter";export const FlexGridFilterMeta={inputs:["defaultFilterType","exclusiveValueSearch","filterColumns","filterDefinition","reApplyFilterOnUpdate","showFilterIcons","showSortButtons","showIncludeSelection"],events:["editingFilter","exclusiveValueSearchChanged","filterApplied","filterChanged","filterChanging"]};export const FlexGridFilter=wjForwardRef((function(e,r){const t=useWjComponentChildBase({ref:r,properties:FlexGridFilterMeta.inputs,events:FlexGridFilterMeta.events,props:e,constructor:wjcGridFilter.FlexGridFilter,needParentInstance:!0,parentProp:"",isParentPropArray:!1,assignedToParent:!1});return Object.assign({$_wjComponent:!0},t)}));