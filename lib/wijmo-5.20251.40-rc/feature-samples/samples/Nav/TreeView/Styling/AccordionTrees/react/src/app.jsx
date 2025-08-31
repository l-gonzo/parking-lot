import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { TreeView } from '@mescius/wijmo.react.nav';
import { toggleClass } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [msg, setMsg] = useState('Ready');
    const [customCSS, setCustomCSS] = useState(true);
    const wjTreeViewControlRef = useRef(null);
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControlRef.current = ctl;
        wjTreeViewControlRef.current.hostElement.addEventListener("click", function (e) {
            if ((e.target).tagName == 'A') {
                setMsg(<p> Navigating to <b>** {e.target.href} **</b> </p>);
                e.preventDefault();
            }
        });
        toggleClass(wjTreeViewControlRef.current.hostElement, 'accordion', customCSS);
    });
    const onCustomCSSClick = () => {
        toggleClass(wjTreeViewControlRef.current.hostElement, 'accordion', !customCSS);
        setCustomCSS(!customCSS);
    };
    return (<div className="container-fluid">
      <div>
        <label>
          Use Custom CSS{' '}
          <input id="customCSS" type="checkbox" checked={customCSS} onClick={onCustomCSSClick}/>
        </label>
        <div id="msg" className="msg">
          {msg}
        </div>
      </div>
      <TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" isContentHtml={true} isAnimated={true} initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
