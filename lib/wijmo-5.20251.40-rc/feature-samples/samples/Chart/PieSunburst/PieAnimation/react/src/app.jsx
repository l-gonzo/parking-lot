import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getData, getRandomData, palette } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [animationMode, setAnimationMode] = useState('All');
    const [easing, setEasing] = useState('Swing');
    const [duration, setDuration] = useState(400);
    const [innerRadius, setInnerRadius] = useState(0);
    const animationRef = useRef(null);
    const insertPieIdxRef = useRef(1);
    const animationInitialized = useEvent((ctrl) => {
        animationRef.current = ctrl;
    });
    const animationModeChanged = useEvent((e) => {
        if (e.selectedValue) {
            setAnimationMode(e.selectedValue);
            animationRef.current.animate();
        }
    });
    const easingChanged = useEvent((e) => {
        if (e.selectedValue) {
            setEasing(e.selectedValue);
            animationRef.current.animate();
        }
    });
    const durationChanged = useEvent((e) => {
        setDuration(e.value);
        animationRef.current.animate();
    });
    const innerRadiusChanged = useEvent((e) => {
        if (e.value < e.min || e.value > e.max) {
            return;
        }
        setInnerRadius(e.value);
    });
    const resetData = useEvent(() => {
        setData(getData());
        insertPieIdxRef.current = 1;
    });
    const addSlice = useEvent(() => {
        data.push(getRandomData('added' + insertPieIdxRef.current));
        insertPieIdxRef.current++;
    });
    const removeSlice = useEvent(() => {
        if (data.length) {
            data.pop();
            insertPieIdxRef.current = insertPieIdxRef.current <= 1 ? 1 : insertPieIdxRef.current--;
        }
    });
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-12 col-xs-12">
          <wjInput.Menu value={animationMode} header='Animation Mode' itemClicked={animationModeChanged}>
            <wjInput.MenuItem value="Point">Point</wjInput.MenuItem>
            <wjInput.MenuItem value="Series">Series</wjInput.MenuItem>
            <wjInput.MenuItem value="All">All</wjInput.MenuItem>
          </wjInput.Menu>
          <wjInput.Menu value={easing} header='Easing' itemClicked={easingChanged}>
            <wjInput.MenuItem value="Linear">Linear</wjInput.MenuItem>
            <wjInput.MenuItem value="Swing">Swing</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutQuad">EaseOutQuad</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutQuad">EaseInOutQuad</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInCubic">EaseInCubic</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutCubic">EaseOutCubic</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutCubic">EaseInOutCubic</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInQuart">EaseInQuart</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutQuart">EaseOutQuart</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutQuart">EaseInOutQuart</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInQuint">EaseInQuint</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutQuint"> EaseOutQuint</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutQuint">EaseInOutQuint</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInSine">EaseInSine</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutSine">EaseOutSine</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutSine">EaseInOutSine</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInExpo">EaseInExpo</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutExpo">EaseOutExpo</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutExpo">EaseInOutExpo</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInCirc">EaseInCirc</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutCirc">EaseOutCirc</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutCirc">EaseInOutCirc</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInBack">EaseInBack</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutBack">EaseOutBack</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutBack">EaseInOutBack</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInBounce">EaseInBounce</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutBounce">EaseOutBounce</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutBounce">EaseInOutBounce</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInElastic">EaseInElastic</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseOutElastic">EaseOutElastic</wjInput.MenuItem>
            <wjInput.MenuItem value="EaseInOutElastic">EaseInOutElastic</wjInput.MenuItem>
          </wjInput.Menu>
          <label htmlFor="pieDuration">Duration:</label>
          <wjInput.InputNumber id="pieDuration" value={duration} min={200} max={5000} step={200} format="n0" valueChanged={durationChanged}>
          </wjInput.InputNumber>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12 col-xs-12">
          <label htmlFor="pieInnerRadius">Inner Radius:</label>
          <wjInput.InputNumber id="pieInnerRadius" value={innerRadius} min={0} max={1} step={0.1} format="n1" valueChanged={innerRadiusChanged}>
          </wjInput.InputNumber>
          <button type="button" className="btn btn-default" onClick={resetData}>reset data</button>
          <button type="button" className="btn btn-default" onClick={addSlice}>add slice</button>
          <button type="button" className="btn btn-default" onClick={removeSlice}>remove slice</button>
        </div>
      </div>
      <wjChart.FlexPie bindingName="id" binding="y0" innerRadius={innerRadius} palette={palette} itemsSource={data}>
        <wjChartAnimate.FlexChartAnimation animationMode={animationMode} easing={easing} duration={duration} initialized={animationInitialized}/>
      </wjChart.FlexPie>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
