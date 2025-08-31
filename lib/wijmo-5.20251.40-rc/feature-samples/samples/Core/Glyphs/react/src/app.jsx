import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
const glyphs = [
    'asterisk', 'calendar', 'check', 'circle', 'clipboard', 'clock', 'diamond',
    'dimension', 'down', 'down-left', 'down-right', 'drag', 'file', 'filter',
    'left', 'measure', 'minus', 'pencil', 'pin', 'plus', 'right', 'square',
    'step-backward', 'step-forward', 'up', 'up-left', 'up-right'
];
function App() {
    return (<div className="container-fluid">
      <table className="table table-condensed">
        <thead>
          <tr>
            <th>Name</th>
            <th>Glyph</th>
            <th>Markup</th>
          </tr>
        </thead>
        <tbody>
          {glyphs.map(function (glyph, index) {
            return <tr>
                <td>
                  {glyph}
                </td>
                <td style={{ fontSize: "125%" }}>
                  <span className={'wj-glyph-' + glyph}></span>
                </td>
                <td>
                  <code>&lt;span class="wj-glyph-{glyph}"&gt;&lt;/span&gt;</code>
                </td>
              </tr>;
        })}
        </tbody>
      </table>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
