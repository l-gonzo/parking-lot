import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getData } from './data';
const filter = { id: '', country: '', color: '', minAmount: '' };
function App() {
    const [count, setCount] = useState(0);
    const [cv] = useState(new wijmo.CollectionView(getData(500), {
        pageSize: 10,
        newItemCreator: () => {
            var newItem = getData(1)[0];
            newItem.id = -1;
            return newItem;
        }
    }));
    const [isEditing, setIsEditing] = useState(false);
    const [groupedList, setGroupedList] = useState(cv.items);
    const timeOut = useRef(null);
    useEffect(() => {
        cv.filter = filterFn;
        cv.collectionChanged.addHandler(() => {
            let gl = cv.items;
            if (cv.groups && cv.groups.length > 0) {
                gl = [];
                cv.groups.forEach(group => addGroup(gl, group));
            }
            setGroupedList(gl);
        });
        cv.currentChanged.addHandler(() => {
            isEditingFn();
            forceUpdate();
        });
    }, []);
    const forceUpdate = () => {
        setCount((prevCount) => prevCount + 1);
    };
    const doFilter = () => {
        if (timeOut.current) {
            clearTimeout(timeOut.current);
        }
        //
        timeOut.current = setTimeout(() => {
            timeOut.current = null;
            cv.refresh();
        }, 250);
    };
    const pageSizeChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            cv.pageSize = sender.selectedValue;
        }
    });
    const idChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            filter.id = sender.selectedValue;
            doFilter();
        }
    });
    const countryChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            filter.country = sender.selectedValue;
            doFilter();
        }
    });
    const colorChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            filter.color = sender.selectedValue;
            doFilter();
        }
    });
    const amountChanged = useEvent((sender) => {
        if (sender.selectedItem) {
            filter.minAmount = sender.selectedValue;
            doFilter();
        }
    });
    // IEditableCollectionView commands
    const isEditingFn = () => {
        setIsEditing(cv.isEditingItem || cv.isAddingNew);
    };
    const edit = () => {
        cv.editItem(cv.currentItem);
        isEditingFn();
    };
    const add = () => {
        cv.addNew();
        isEditingFn();
    };
    const deleteItem = () => {
        cv.remove(cv.currentItem);
        isEditingFn();
    };
    const commit = () => {
        cv.commitEdit();
        cv.commitNew();
        isEditingFn();
    };
    const cancel = () => {
        cv.cancelEdit();
        cv.cancelNew();
        isEditingFn();
    };
    const moveCurrentTo = (item) => {
        if (!isEditing && !isGroup(item)) {
            cv.moveCurrentTo(item);
            forceUpdate();
        }
    };
    // sorting
    const getSort = (propName) => {
        let sd = cv.sortDescriptions;
        if (sd.length > 0 && sd[0].property == propName) {
            return sd[0].ascending ? '▲' : '▼';
        }
        return '◇';
    };
    const toggleSort = (propName) => {
        let sd = cv.sortDescriptions, ascending = true;
        //
        if (sd.length > 0 && sd[0].property == propName) {
            ascending = !sd[0].ascending;
        }
        //
        // remove any old sort descriptors and add the new one
        sd.splice(0, sd.length, new wijmo.SortDescription(propName, ascending));
    };
    // grouping
    const getGroup = (propName) => {
        let index = findGroup(propName);
        return index < 0
            ? /*'▯' +*/ Array(cv.groupDescriptions.length + 2).join('▷')
            : /*'▮' +*/ Array(index + 2).join('▶');
    };
    const toggleGroup = (propName) => {
        let gd = cv.groupDescriptions, index = findGroup(propName);
        //
        if (index >= 0) {
            gd.removeAt(index);
        }
        else {
            if (propName == 'amount') {
                // when grouping by amount, use ranges instead of specific values
                gd.push(new wijmo.PropertyGroupDescription(propName, (item) => {
                    if (item.amount > 1000)
                        return 'Large Amounts';
                    if (item.amount > 100)
                        return 'Medium Amounts';
                    if (item.amount > 0)
                        return 'Small Amounts';
                    //
                    return 'Negative Amounts';
                }));
            }
            else {
                // group by specific property values
                gd.push(new wijmo.PropertyGroupDescription(propName));
            }
        }
    };
    const isGroup = (item) => {
        return item instanceof wijmo.CollectionViewGroup;
    };
    const addGroup = (groupedList, g) => {
        groupedList.push(g);
        //
        if (g.isBottomLevel) {
            g.items.forEach((item) => groupedList.push(item));
        }
        else {
            g.groups.forEach((group) => addGroup(groupedList, group));
        }
    };
    const findGroup = (propName) => {
        let gd = cv.groupDescriptions;
        for (let i = 0; i < gd.length; i++) {
            let pgd = gd[i];
            if (pgd.propertyName == propName) {
                return i;
            }
        }
        return -1;
    };
    // filtering
    const filterFn = (item) => {
        // check each filter parameter
        let f = filter;
        //
        if (f) {
            if ((f.id == 'odd' && item.id % 2 == 0) || (f.id == 'even' && item.id % 2 != 0)) {
                return false;
            }
            //
            if (f.country && item.country.indexOf(f.country) < 0) {
                return false;
            }
            //
            if (f.color && item.color.indexOf(f.color) < 0) {
                return false;
            }
            //
            if ((f.minAmount || f.minAmount === 0) && item.amount < f.minAmount) {
                return false;
            }
        }
        //
        // all passed, return true to include the item
        return true;
    };
    const updateCurrentItem = (target, binding) => {
        cv.currentItem[binding] = target.value;
        forceUpdate();
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-md-6">
          <h4>Current Item</h4>
          <dl className="dl-horizontal">
            <dt>ID</dt>
            <dd>
              <input type="text" className="form-control" value={cv.currentItem ? cv.currentItem.id : ''} onChange={e => updateCurrentItem(e.target, 'id')} disabled={!isEditing}/>
            </dd>
            <dt>Country</dt>
            <dd>
              <input type="text" className="form-control" value={cv.currentItem ? cv.currentItem.country : ''} onChange={e => updateCurrentItem(e.target, 'country')} disabled={!isEditing}/>
            </dd>
            <dt>Color</dt>
            <dd>
              <input type="text" className="form-control" value={cv.currentItem ? cv.currentItem.color : ''} onChange={e => updateCurrentItem(e.target, 'color')} disabled={!isEditing}/>
            </dd>
            <dt>Amount</dt>
            <dd>
              <input type="number" className="form-control" value={cv.currentItem ? cv.currentItem.amount : ''} onChange={e => updateCurrentItem(e.target, 'amount')} disabled={!isEditing}/>
            </dd>
            <dt></dt>
            <dd>
              <div className="btn-group data-btn-group">
                <button onClick={edit} style={{ display: !isEditing ? '' : 'none' }} className="btn btn-default btn-sm">Edit</button>
                <button onClick={add} style={{ display: !isEditing ? '' : 'none' }} className="btn btn-default btn-sm">Add</button>
                <button onClick={deleteItem} style={{ display: !isEditing ? '' : 'none' }} className="btn btn-default btn-sm">Delete</button>
                <button onClick={commit} style={{ display: isEditing ? '' : 'none' }} className="btn btn-default btn-sm">Commit</button>
                <button onClick={cancel} style={{ display: isEditing ? '' : 'none' }} className="btn btn-default btn-sm">Cancel</button>
              </div>
            </dd>
          </dl>
        </div>
        <div className="col-md-6">
          <h4>Navigation</h4>
          <dl>
            <dt>items</dt>
            <dd>
              <wjInput.CollectionViewNavigator cv={cv}></wjInput.CollectionViewNavigator>
            </dd>
            <dt>pages</dt>
            <dd>
              <wjInput.CollectionViewNavigator cv={cv} byPage></wjInput.CollectionViewNavigator>
            </dd>
          </dl>
          <wjInput.Menu header='Page Size' value={cv.pageSize} itemClicked={pageSizeChanged}>
            <wjInput.MenuItem value={0}>No Paging</wjInput.MenuItem>
            <wjInput.MenuItem value={10}>10</wjInput.MenuItem>
            <wjInput.MenuItem value={15}>15</wjInput.MenuItem>
            <wjInput.MenuItem value={30}>30</wjInput.MenuItem>
            <wjInput.MenuItem value={50}>50</wjInput.MenuItem>
          </wjInput.Menu>
        </div>
      </div>

      <table className="table table-condensed table-bordered">
        <thead>
          <tr className="active">
            <th className="text-center">
              <div className="btn-group">
                <wjInput.Menu header='ID' value={filter.id} itemClicked={idChanged} style={{ display: "block" }}>
                  <wjInput.MenuItem value=''>(All)</wjInput.MenuItem>
                  <wjInput.MenuItem value='odd'>Odd</wjInput.MenuItem>
                  <wjInput.MenuItem value='even'>Even</wjInput.MenuItem>
                </wjInput.Menu>
                <button className="btn btn-default" onClick={e => toggleSort('id')}>{getSort('id')}</button>
              </div>
            </th>
            <th className="text-center">
              <div className="btn-group">
                <wjInput.Menu header='Country' value={filter.country} itemClicked={countryChanged} style={{ display: "block" }}>
                  <wjInput.MenuItem value="">(All)</wjInput.MenuItem>
                  <wjInput.MenuItem value="US">US</wjInput.MenuItem>
                  <wjInput.MenuItem value="Germany">Germany</wjInput.MenuItem>
                  <wjInput.MenuItem value="UK">UK</wjInput.MenuItem>
                  <wjInput.MenuItem value="Japan">Japan</wjInput.MenuItem>
                  <wjInput.MenuItem value="Italy">Italy</wjInput.MenuItem>
                  <wjInput.MenuItem value="Greece">Greece</wjInput.MenuItem>
                  <wjInput.MenuItem value="France">France</wjInput.MenuItem>
                </wjInput.Menu>
                <button className="btn btn-default" onClick={e => toggleSort('country')}>{getSort('country')}</button>
                <button className="btn btn-default" onClick={e => toggleGroup('country')}>{getGroup('country')}</button>
              </div>
            </th>
            <th className="text-center">
              <div className="btn-group">
                <wjInput.Menu header='Color' value={filter.color} itemClicked={colorChanged} style={{ display: "block" }}>
                  <wjInput.MenuItem value="">(All)</wjInput.MenuItem>
                  <wjInput.MenuItem value="Black">Black</wjInput.MenuItem>
                  <wjInput.MenuItem value="White">White</wjInput.MenuItem>
                  <wjInput.MenuItem value="Red">Red</wjInput.MenuItem>
                  <wjInput.MenuItem value="Green">Green</wjInput.MenuItem>
                  <wjInput.MenuItem value="Blue">Blue</wjInput.MenuItem>
                  <wjInput.MenuItem value="Yellow">Yellow</wjInput.MenuItem>
                  <wjInput.MenuItem value="Brown">Brown</wjInput.MenuItem>
                  <wjInput.MenuItem value="Orange">Orange</wjInput.MenuItem>
                </wjInput.Menu>
                <button className="btn btn-default" onClick={e => toggleSort('color')}>{getSort('color')}</button>
                <button className="btn btn-default" onClick={e => toggleGroup('color')}>{getGroup('color')}</button>
              </div>
            </th>
            <th className="text-center">
              <div className="btn-group">
                <wjInput.Menu header='Amount' value={filter.minAmount} itemClicked={amountChanged} style={{ display: "block" }}>
                  <wjInput.MenuItem value="">(All)</wjInput.MenuItem>
                  <wjInput.MenuItem value={0}>{'>'} 0</wjInput.MenuItem>
                  <wjInput.MenuItem value={500}>{'>'} 500</wjInput.MenuItem>
                  <wjInput.MenuItem value={1000}>{'>'} 1000</wjInput.MenuItem>
                </wjInput.Menu>
                <button className="btn btn-default" onClick={e => toggleSort('amount')}>{getSort('amount')}</button>
                <button className="btn btn-default" onClick={e => toggleGroup('amount')}>{getGroup('amount')}</button>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {groupedList.map((item, index) => {
            return <tr key={index} className={item == cv.currentItem ? 'success' : ''} onClick={e => moveCurrentTo(item)}>
                <td style={{ display: isGroup(item) ? '' : 'none' }} colSpan={4} className="active">
                  <span style={{ display: 'inline-block', width: (item.level * 25) + 'px' }}></span>
                  <b>{item.name}</b> ( items)
                </td>

                <td style={{ display: isGroup(item) ? 'none' : '' }} className="text-center">{item.id}</td>
                <td style={{ display: isGroup(item) ? 'none' : '' }} className="text-center">{item.country}</td>
                <td style={{ display: isGroup(item) ? 'none' : '' }} className="text-center">{item.color}</td>
                <td style={{ display: isGroup(item) ? 'none' : '' }} className="text-center">{item.amount}</td>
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
