import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <p>
        This ComboBox uses a <b>wjItemTemplate</b> <i>render prop</i> to customize
        the display of the items in the drop-down list.
      </p>
      <wjInput.ComboBox displayMemberPath="name" headerPath="name" itemsSource={data} wjItemTemplate={(context) => (<div className="item">
            <h1>{context.item.name}</h1>
            <b>{context.item.city}</b> ({context.item.state})<br />
            {context.item.address}<br />
            Phone: <b>{context.item.phone}</b><br />
            Fax: <b>{context.item.fax}</b><br />
            Website: <span className="link-text" data-url="{context.item.site}" onClick={(e) => {
                const url = e.currentTarget.dataset.url;
                if (url)
                    window.open(url, "_blank");
            }}>
                        {context.item.site}
                    </span><br />
          </div>)}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
