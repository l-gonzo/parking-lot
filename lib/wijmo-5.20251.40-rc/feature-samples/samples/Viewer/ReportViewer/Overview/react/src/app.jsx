import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { MouseMode, ViewMode } from '@mescius/wijmo.viewer';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjViewer from '@mescius/wijmo.react.viewer';
import './app.css';
function App() {
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [mouseMode, setMouseMode] = useState(MouseMode.SelectTool);
    const [viewMode, setViewMode] = useState(ViewMode.Single);
    const [zoomFactor, setZoomFactor] = useState(1);
    const handleViewModeChange = useEvent((sender) => {
        setViewMode(sender.viewMode);
    });
    const handleMouseModeChange = useEvent((sender) => {
        setMouseMode(sender.selectedValue);
    });
    const handleFullScreenChange = useEvent((sender) => {
        setIsFullScreen(sender.fullScreen);
    });
    const handleZoomFactorChange = useEvent((sender) => {
        setZoomFactor(sender.zoomFactor);
    });
    const handleZoomFactorValueChange = useEvent((sender) => {
        if (sender.value) {
            setZoomFactor(sender.value);
        }
    });
    const handleViewModeCheckboxChange = () => {
        setViewMode(viewMode === ViewMode.Single ? ViewMode.Continuous : ViewMode.Single);
    };
    const handleFullScreenCheckboxChange = () => {
        setIsFullScreen(!isFullScreen);
    };
    return (<div className="container-fluid">
      <div className="col-md-12">
        <div className="row">
          <wjViewer.ReportViewer filePath="ReportsRoot/Formatting/AlternateBackground.flxr" reportName="AlternateBackground" viewMode={viewMode} mouseMode={mouseMode} fullScreen={isFullScreen} zoomFactor={zoomFactor} serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report" viewModeChanged={handleViewModeChange} fullScreenChanged={handleFullScreenChange} zoomFactorChanged={handleZoomFactorChange}/>
        </div>
        <br />
        <div className="row">
          <div className="form-horizontal">
            <div className="form-group">
              <div className="col-md-3">
                <div className="checkbox">
                  <label>
                    <input type="checkbox" checked={!!viewMode} onChange={handleViewModeCheckboxChange}/>
                    Continuous View Mode
                  </label>
                </div>
              </div>
              <div className="col-md-3">
                <wjInput.Menu header='Mouse mode' value={mouseMode} itemClicked={handleMouseModeChange}>
                  <wjInput.MenuItem value={MouseMode.SelectTool}>
                    SelectTool
                  </wjInput.MenuItem>
                  <wjInput.MenuItem value={MouseMode.MoveTool}>
                    MoveTool
                  </wjInput.MenuItem>
                  <wjInput.MenuItem value={MouseMode.RubberbandTool}>
                    RubberbandToo
                  </wjInput.MenuItem>
                  <wjInput.MenuItem value={MouseMode.MagnifierTool}>
                    MagnifierTool
                  </wjInput.MenuItem>
                </wjInput.Menu>
              </div>
              <div className="col-md-2">
                <div className="checkbox">
                  <label>
                    <input type="checkbox" checked={isFullScreen} onChange={handleFullScreenCheckboxChange}/>
                    Full Screen
                  </label>
                </div>
              </div>
              <div className="col-mod-4">
                <label className="col-md-2 control-label">Zoom Factor</label>
                <div className="col-md-2">
                  <wjInput.InputNumber value={zoomFactor} min={0.05} max={10} step={0.1} format="n2" valueChanged={handleZoomFactorValueChange}/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
