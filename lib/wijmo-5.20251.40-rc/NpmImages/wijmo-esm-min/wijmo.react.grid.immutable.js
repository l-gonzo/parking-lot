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

var __assign=this&&this.__assign||function(){return(__assign=Object.assign||function(r){for(var t,e=1,i=arguments.length;e<i;e++){t=arguments[e];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(r[a]=t[a])}return r}).apply(this,arguments)};import{useWjComponentChildBase,wjForwardRef}from"wijmo/wijmo.react.base";import*as wjcGridImmutable from"wijmo/wijmo.grid.immutable";export var ImmutabilityProviderMeta={inputs:["itemsSource"],events:["cloningItem","dataChanged"]};export var ImmutabilityProvider=wjForwardRef((function(r,t){var e=useWjComponentChildBase({ref:t,properties:ImmutabilityProviderMeta.inputs,events:ImmutabilityProviderMeta.events,props:r,constructor:wjcGridImmutable.ImmutabilityProvider,needParentInstance:!0,parentProp:"",isParentPropArray:!1,assignedToParent:!1});return __assign({$_wjComponent:!0},e)}));