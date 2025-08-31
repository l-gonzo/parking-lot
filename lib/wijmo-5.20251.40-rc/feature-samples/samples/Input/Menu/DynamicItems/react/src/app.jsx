import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getMusicians, palettes } from './data';
function App() {
    const [musicians, setMusicians] = useState([]);
    const [palette, setPalette] = useState('Standard');
    useEffect(() => {
        const musicianNames = getMusicians();
        for (let i = 0; i < musicianNames.length; i++) {
            let item = {
                id: i,
                name: musicianNames[i],
                photo: '|Paul|John|George|Ringo|'
                    .indexOf('|' + musicianNames[i] + '|') >= 0
                    ? 'resources/' + musicianNames[i] + '.png'
                    : null
            };
            musicians.push(item);
            setMusicians([...musicians]);
        }
    }, []);
    const menuItemClicked = useEvent((menu) => {
        alert(`You selected option **${menu.selectedIndex}** from menu **${menu.header}**`);
    });
    return (<div className="container-fluid">
      <p>
        This Menu is bound to an array of items' data using the <b>itemsSource</b> property,
        and customizes items content using a <b>wjItemTemplate</b> <i>render prop</i>.
      </p>
      <div className="form-group">
        <wjInput.Menu header="Artists" itemClicked={menuItemClicked} itemsSource={musicians} wjItemTemplate={(context) => (<div style={{ minWidth: '160px' }}>
              {context.itemIndex + 1}. <b>{context.item.name}</b>
              {context.item.photo ?
                <div>
                  <img src={context.item.photo} height="50"/>
                </div>
                : null}
            </div>)}>
        </wjInput.Menu>
      </div>
      <p>
        For this Menu we generate an array of <b>MenuItem</b> components with custom
        item content, using the Array <b>map</b> function iterating through an array
        of palette data.
      </p>
      <div className="form-group">
        <wjInput.Menu header="Palette" value={palette}>
          {palettes.map((value) => {
            return <wjInput.MenuItem value={value.name}>
              {value.name}
              <span style={{ float: 'right' }}>
                {value.colors.map((color) => {
                    return <div style={{
                            backgroundColor: color,
                            display: 'inline',
                            padding: '2px',
                            height: '10px',
                            width: '3px'
                        }}>
                  </div>;
                })}
              </span>
            </wjInput.MenuItem>;
        })}
        </wjInput.Menu>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
