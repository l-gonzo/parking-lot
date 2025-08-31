import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { Control } from '@mescius/wijmo';
import { Menu } from '@mescius/wijmo.react.input';
import './app.css';
import { menuTree } from './data';
function App() {
    const [isAnimated, setIsAnimated] = useState(true);
    const [openOnHover, setOpenOnHover] = useState(true);
    const menuTargetRef = useRef(null);
    const initFormatMenu = useEvent((sender) => {
        sender.command = {
            executeCommand: (param) => {
                if (menuTargetRef.current) {
                    let ts = menuTargetRef.current.style;
                    let cssStyle = getComputedStyle(menuTargetRef.current, null);
                    switch (param.prop) {
                        case 'face':
                            ts.fontFamily = param.header;
                            break;
                        case 'font':
                            switch (param.header) {
                                case 'Bold':
                                    ts.fontWeight = ts.fontWeight ? '' : 'bold';
                                    break;
                                case 'Italic':
                                    ts.fontStyle = ts.fontStyle ? '' : 'italic';
                                    break;
                                case 'Underline':
                                    ts.textDecoration = ts.textDecoration ? '' : 'underline';
                                    break;
                                case 'Larger':
                                    ts.fontSize = (parseFloat(cssStyle.fontSize) * 1.2) + 'px';
                                    break;
                                case 'Smaller':
                                    ts.fontSize = (parseFloat(cssStyle.fontSize) * .8) + 'px';
                                    break;
                            }
                            break;
                        case 'color':
                            ts.color = param.header.toLowerCase();
                            break;
                        case 'background':
                            ts.background = param.header.toLowerCase();
                            break;
                    }
                }
            },
            canExecuteCommand: (param) => {
                if (menuTargetRef.current) {
                    let ts = menuTargetRef.current.style;
                    let cssStyle = getComputedStyle(menuTargetRef.current, null);
                    switch (param.prop) {
                        case 'face':
                            return ts.fontFamily != param.header;
                        case 'font':
                            switch (param.header) {
                                case 'Larger':
                                    return parseFloat(cssStyle.fontSize) < 24;
                                case 'Smaller':
                                    return parseFloat(cssStyle.fontSize) > 8;
                            }
                            break;
                        case 'color':
                        case 'background':
                            let color = param.header.toLowerCase();
                            return ts.color != color && ts.backgroundColor != color;
                    }
                }
                return true;
            }
        };
    });
    const menuItemClicked = useEvent((sender) => {
        if (menuTargetRef.current) {
            menuTargetRef.current.innerHTML = `Thank you for clicking <b><i>${sender.text}</i></b>!`;
        }
    });
    const changeOpenOnHover = useEvent((value) => {
        setOpenOnHover(value);
    });
    const changeAnimation = useEvent((value) => {
        setIsAnimated(value);
    });
    const changeRtl = useEvent((value) => {
        let menubar = document.querySelector('.menubar');
        menubar.setAttribute('dir', value ? 'rtl' : 'ltr');
        Control.refreshAll(menubar);
    });
    return (<div className="container-fluid">
      <div className="menubar">
        <Menu id="fileMenu" header="File" displayMemberPath="header" subItemsPath="items" showDropDownButton={false} openOnHover={openOnHover} isAnimated={isAnimated} itemsSource={menuTree.fileMenu} itemClicked={menuItemClicked}/>
        <Menu id="editMenu" header="Edit" displayMemberPath="header" subItemsPath="items" showDropDownButton={false} openOnHover={openOnHover} isAnimated={isAnimated} itemsSource={menuTree.editMenu} itemClicked={menuItemClicked}/>
        <Menu id="formatMenu" header="Format" displayMemberPath="header" subItemsPath="items" openOnHover={openOnHover} isAnimated={isAnimated} itemsSource={menuTree.formatMenu} initialized={initFormatMenu}/>
      </div>
      <p id="menuTarget" ref={menuTargetRef}>
        Wijmo Menus are great!
      </p>
      <label>
        openOnHover&nbsp;
        <input type="checkbox" defaultChecked={openOnHover} onChange={e => { changeOpenOnHover(e.target.checked); }}/>
      </label>
      <label>
        isAnimated&nbsp;
        <input type="checkbox" defaultChecked={isAnimated} onChange={e => { changeAnimation(e.target.checked); }}/>
      </label>
      <label>
        Right-to-Left&nbsp;
        <input type="checkbox" defaultChecked={false} onChange={e => { changeRtl(e.target.checked); }}/>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
