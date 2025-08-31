import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const menuRef = useRef(null);
    const onTreeViewInitialized = useEvent((sender) => {
        sender.hostElement.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if (menuRef.current) {
                menuRef.current.show(e);
            }
        });
    });
    const onMenuInitialized = useEvent((sender) => {
        menuRef.current = sender;
    });
    const menuItemClick = () => {
        alert('thanks for selecting ' + menuRef.current.selectedValue);
    };
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={onTreeViewInitialized}>
      </wjNav.TreeView>
      <wjInput.Menu itemClicked={menuItemClick} initialized={onMenuInitialized} style={{ display: "none" }}>
        <wjInput.MenuItem value="option1">Option 1</wjInput.MenuItem>
        <wjInput.MenuItem value="option2">Option 2</wjInput.MenuItem>
        <wjInput.MenuSeparator></wjInput.MenuSeparator>
        <wjInput.MenuItem value="option3">Option 3</wjInput.MenuItem>
        <wjInput.MenuItem value="option4">Option 4</wjInput.MenuItem>
      </wjInput.Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
