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

"use strict";var __assign=this&&this.__assign||function(){return(__assign=Object.assign||function(e){for(var r,t=1,i=arguments.length;t<i;t++){r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(this,arguments)},__importStar=this&&this.__importStar||function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.hasOwnProperty.call(e,t)&&(r[t]=e[t]);r.default=e;return r};Object.defineProperty(exports,"__esModule",{value:!0});var wijmo_react_base_1=require("@mescius/wijmo.react.base"),wjcGridFilter=__importStar(require("@mescius/wijmo.grid.filter"));exports.FlexGridFilterMeta={inputs:["defaultFilterType","exclusiveValueSearch","filterColumns","filterDefinition","reApplyFilterOnUpdate","showFilterIcons","showSortButtons","showIncludeSelection"],events:["editingFilter","exclusiveValueSearchChanged","filterApplied","filterChanged","filterChanging"]};exports.FlexGridFilter=wijmo_react_base_1.wjForwardRef((function(e,r){var t=wijmo_react_base_1.useWjComponentChildBase({ref:r,properties:exports.FlexGridFilterMeta.inputs,events:exports.FlexGridFilterMeta.events,props:e,constructor:wjcGridFilter.FlexGridFilter,needParentInstance:!0,parentProp:"",isParentPropArray:!1,assignedToParent:!1});return __assign({$_wjComponent:!0},t)}));