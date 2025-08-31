import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { InputColor } from '@mescius/wijmo.react.input';
import { Color, Globalize } from '@mescius/wijmo';
import './app.css';
const getChannel = (rgb) => {
    rgb /= 255;
    return rgb <= 0.03928 ? rgb / 12.92 : Math.pow((rgb + 0.055) / 1.055, 2.4);
};
// https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_Colors_and_Luminance
const getRelativeLuminance = (color) => {
    let c = new Color(color);
    let r = getChannel(c.r);
    let g = getChannel(c.g);
    let b = getChannel(c.b);
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
};
const getRatio = (fore, back) => {
    let lFore = getRelativeLuminance(fore);
    let lBack = getRelativeLuminance(back);
    return (Math.max(lFore, lBack) + 0.05) / (Math.min(lFore, lBack) + 0.05);
};
function App() {
    const [fore, setFore] = useState('black');
    const [back, setBack] = useState('white');
    const [ratio, setRatio] = useState(getRatio(fore, back));
    const handleForeChange = useEvent((s) => {
        setFore(s.value);
        setRatio(getRatio(s.value, back));
    });
    const handleBackChange = useEvent((s) => {
        setBack(s.value);
        setRatio(getRatio(fore, s.value));
    });
    return (<div className="container-fluid">
      <h1>Contrast Checker</h1>
      <div className="row">
        <div className="col-md-4">
          <h3>Foreground Color</h3>
          <InputColor value={fore} valueChanged={handleForeChange}/>
          <h3>Background Color</h3>
          <InputColor value={back} valueChanged={handleBackChange}/>
        </div>
        <div className="col-md-4">
          <h3>Contrast Ratio</h3>
          <div id="ratio" style={{ 'borderColor': ratio < 7 ? 'whitesmoke' : 'darkgreen' }}>
            <b>{Globalize.format(ratio, 'g1')}</b>:1
          </div>
          <h3>Result</h3>
          <p className="sample" style={{ 'color': fore, 'background': back }}>
            Normal Text
          </p>
          <p>
            WCAG AA:&nbsp;
            <span id="aa-normal" className={'result' + (ratio < 4.5 ? ' fail' : '')}>
              {ratio < 4.5 ? 'Fail' : 'Pass'}
            </span>
            WCAG AAA:&nbsp;
            <span id="aaa-normal" className={'result' + (ratio < 7 ? ' fail' : '')}>
              {ratio < 7 ? 'Fail' : 'Pass'}
            </span>
          </p>
          <p className="sample large" style={{ 'color': fore, 'background': back }}>
            Large Text
          </p>
          <p>
            WCAG AA:&nbsp;
            <span id="aa-large" className={'result' + (ratio < 3 ? ' fail' : '')}>
              {ratio < 3 ? 'Fail' : 'Pass'}
            </span>
            WCAG AAA:&nbsp;
            <span id="aaa-large" className={'result' + (ratio < 4.5 ? ' fail' : '')}>
              {ratio < 4.5 ? 'Fail' : 'Pass'}
            </span>
          </p>
        </div>
      </div>
      <h3>Explanation</h3>
      <p>
        WCAG 2.0 level AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.
      </p>
      <p>
        WCAG 2.1 requires a contrast ratio of at least 3:1 for graphics and user interface components (such as form input borders).
      </p>
      <p>
        WCAG Level AAA requires a contrast ratio of at least 7:1 for normal text and 4.5:1 for large text.
      </p>
      <p>
        For more details, please see{' '}
        <a href="https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_Colors_and_Luminance" target="_blank">
          The Science of Color Contrast
        </a>
        .
      </p>
    </div>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
