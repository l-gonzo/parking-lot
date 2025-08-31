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

import{ControlBaseMeta,useWjComponentBase,wjForwardRef}from"@mescius/wijmo.react.base";import*as wjcViewer from"@mescius/wijmo.viewer";export var ViewerBaseMeta={inputs:ControlBaseMeta.inputs.concat(["filePath","fullScreen","mouseMode","requestHeaders","serviceUrl","thresholdWidth","viewMode","zoomFactor","zoomMode"]),events:ControlBaseMeta.events.concat(["beforeSendRequest","fullScreenChanged","mouseModeChanged","pageIndexChanged","pageLoaded","queryLoadingData","viewModeChanged","zoomFactorChanged","zoomModeChanged"])};export var ReportViewerMeta={inputs:ViewerBaseMeta.inputs.concat(["paginated","parameters","reportName"]),events:ViewerBaseMeta.events.slice()};export var ReportViewer=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:ReportViewerMeta.inputs,events:ReportViewerMeta.events,props:e,constructor:wjcViewer.ReportViewer}).renderResult}));export var PdfViewerMeta={inputs:ViewerBaseMeta.inputs.slice(),events:ViewerBaseMeta.events.slice()};export var PdfViewer=wjForwardRef((function(e,r){return useWjComponentBase({ref:r,properties:PdfViewerMeta.inputs,events:PdfViewerMeta.events,props:e,constructor:wjcViewer.PdfViewer}).renderResult}));