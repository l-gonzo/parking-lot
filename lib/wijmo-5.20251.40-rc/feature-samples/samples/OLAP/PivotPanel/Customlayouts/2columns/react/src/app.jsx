import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { data } from './data';
const ngPanel = new wjcOlap.PivotEngine({
    itemsSource: data,
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'] // summarize amounts
});
// custom template for PivotPanel, which uses Grid-based layout for the PivotPanel
const customTemplate = `
<div class="root">    
<div class="field-list-label">    
  <label wj-part="g-flds"></label>    
</div>    
<div class="field-list pad">    
  <div wj-part="d-fields"></div>    
</div>    
<div class="drag-areas-label">    
  <label wj-part="g-drag"></label>    
</div>    
<div class="filter-list pad">    
  <label>    
    <span class="wj-glyph wj-glyph-filter"></span>     
    <span wj-part="g-flt"></span>    
  </label>    
  <div wj-part="d-filters"></div>    
</div>    
<div class="column-list pad bdr-left">    
  <label>    
    <span class="wj-glyph">⫴</span>     
    <span wj-part="g-cols"></span>    
  </label>    
  <div wj-part="d-cols"></div>    
</div>    
<div class="row-list pad bdr-top">    
  <label>    
    <span class="wj-glyph">≡</span>     
    <span wj-part="g-rows"></span>    
  </label>    
  <div wj-part="d-rows"></div>    
</div>    
<div class="values-list pad bdr-left bdr-top">    
  <label>    
    <span class="wj-glyph">Σ</span>     
    <span wj-part="g-vals"></span>    
  </label>    
  <div wj-part="d-vals"></div>    
</div>    
<div wj-part="d-prog" class="progress-bar"></div>    
<div class="control-area">    
  <label>    
    <input wj-part="chk-defer" type="checkbox">     
    <span wj-part="g-defer">Defer Updates</span>    
  </label>    
  <button wj-part="btn-update" class="wj-btn wj-state-disabled" type="button" disabled>
    Update    
  </button>    
</div>    
</div> 
`;
wjcOlap.PivotPanel.controlTemplate = customTemplate;
ngPanel.fields.getField('Amount').format = 'c0';
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-6">
          <p>
            Here is the PivotPanel:
          </p>
          <Olap.PivotPanel id="sample-panel" itemsSource={ngPanel}/>
        </div>
        <div className="col-sm-6">
          <p>
            And here is the output view:
          </p>
          <Olap.PivotGrid itemsSource={ngPanel}/>
        </div>
      </div>
      <div className="panel panel-warning">
        <div className="panel-heading">
          IE11 support for CSS Grid layouts is outdated and will
          not be updated, but you can use
          <a href="https://autoprefixer.github.io/">AutoPrefixer</a>
          to add the IE11 support to your CSS automatically.
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
