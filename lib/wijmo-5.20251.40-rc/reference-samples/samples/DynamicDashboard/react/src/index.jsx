import './license';
// Wijmo and Material Design Lite
import '@mescius/wijmo.styles/themes/material/wijmo.theme.material.indigo-amber.css';
// Styles 
import './index.css';
//React
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { App } from './App';
setTimeout(() => {
    const container = document.getElementById('app');
    if (container) {
        const root = ReactDOM.createRoot(container);
        root.render(<App />);
    }
}, 100);
