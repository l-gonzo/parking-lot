import './license';
// Styles 
import '@mescius/wijmo.styles/wijmo.css';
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
