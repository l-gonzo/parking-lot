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

var __assign=this&&this.__assign||function(){return(__assign=Object.assign||function(r){for(var e,t=1,i=arguments.length;t<i;t++){e=arguments[t];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(r[a]=e[a])}return r}).apply(this,arguments)};import{useWjComponentChildBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjcGridImmutable from"@mescius/wijmo.grid.immutable";export var ImmutabilityProviderMeta={inputs:["itemsSource"],events:["cloningItem","dataChanged"]};export var ImmutabilityProvider=wjForwardRef((function(r,e){var t=useWjComponentChildBase({ref:e,properties:ImmutabilityProviderMeta.inputs,events:ImmutabilityProviderMeta.events,props:r,constructor:wjcGridImmutable.ImmutabilityProvider,needParentInstance:!0,parentProp:"",isParentPropArray:!1,assignedToParent:!1});return __assign({$_wjComponent:!0},t)}));