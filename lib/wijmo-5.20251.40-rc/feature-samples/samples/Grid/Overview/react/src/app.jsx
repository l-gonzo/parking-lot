import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch';
import * as wjCore from '@mescius/wijmo';
import { InputDate, InputTime } from '@mescius/wijmo.input';
import { CellMaker, SparklineMarkers } from '@mescius/wijmo.grid.cellmaker';
import { DataMap } from '@mescius/wijmo.grid';
import { FlexGrid, FlexGridColumn, FlexGridCellTemplate } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import { FlexGridSearch } from '@mescius/wijmo.react.grid.search';
import { GroupPanel as FlexGridGroupPanel } from '@mescius/wijmo.react.grid.grouppanel';
import './app.css';
import { DataService, Country, KeyValue } from './data';
import { ExportService } from './export';
const dataService = new DataService();
const exportService = new ExportService();
const buildDataMap = (items) => {
    const map = [];
    for (let i = 0; i < items.length; i++) {
        map.push({ key: i, value: items[i] });
    }
    return new DataMap(map, 'key', 'value');
};
function App() {
    const [count, setCount] = useState(0);
    const [itemsCount, setItemsCount] = useState(500);
    const [isExcelPreparing, setIsExcelPreparing] = useState(false);
    const [isExcelExporting, setIsExcelExporting] = useState(false);
    const [excelProgress, setExcelProgress] = useState(0);
    const flex = useRef(null);
    const theGrid = useRef(null);
    const theSearch = useRef(null);
    const lastId = useRef(itemsCount);
    const productMap = useRef(buildDataMap(dataService.getProducts()));
    const countryMap = useRef(new DataMap(dataService.getCountries(), 'id', 'name'));
    const colorMap = useRef(buildDataMap(dataService.getColors()));
    const dateEditor = useRef(new InputDate(document.createElement('div'), {
        format: 'MM/dd/yyyy',
        isRequired: false
    }));
    const timeEditor = useRef(new InputTime(document.createElement('div'), {
        format: 'HH:mm',
        isRequired: false
    }));
    const historyCellTemplate = useRef(CellMaker.makeSparkline({
        markers: SparklineMarkers.High | SparklineMarkers.Low,
        maxPoints: 25,
        label: 'price history',
    }));
    const ratingCellTemplate = useRef(CellMaker.makeRating({
        range: [1, 5],
        label: 'rating'
    }));
    const forceUpdate = () => setCount(count + 1);
    useEffect(() => {
        exportService.cancelExcelExport();
        // connect search box and grid
        theSearch.current.control.grid = theGrid.current.control;
    }, []);
    const countryCellTemplate = useEvent((ctx) => {
        const country = countryMap.current.getDataItem(ctx.item.countryId) || Country.NotFound;
        return (<React.Fragment>
        <span className={`flag-icon flag-icon-${country.flag}`}/>
        {' '}{country.name}{' '}
      </React.Fragment>);
    });
    const colorCellTemplate = useEvent((ctx) => {
        const color = (colorMap.current.getDataItem(ctx.item.colorId) || KeyValue.NotFound).value;
        return (<React.Fragment>
        <span className="color-tile" style={{ background: color }}/>
        {' '}{color}{' '}
      </React.Fragment>);
    });
    const changeCellTemplate = useEvent((ctx) => {
        const change = ctx.item.change;
        let cssClass = '';
        let displayValue = '';
        if (wjCore.isNumber(change)) {
            if (change > 0) {
                cssClass = 'change-up';
            }
            else if (change < 0) {
                cssClass = 'change-down';
            }
            displayValue = wjCore.Globalize.formatNumber(change, 'c');
        }
        else if (!wjCore.isUndefined(change) && change !== null) {
            displayValue = wjCore.changeType(change, wjCore.DataType.String);
        }
        return (<span className={cssClass}>
        {displayValue}
      </span>);
    });
    const gridInitialized = useEvent((ctl) => {
        ctl.itemsSource = createItemsSource(itemsCount);
        flex.current = ctl;
        forceUpdate();
    });
    const itemsCountChanged = (e) => {
        const itemsCount = parseInt(e.target.value);
        setItemsCount(itemsCount);
        flex.current.itemsSource.collectionChanged.removeAllHandlers();
        lastId.current = itemsCount;
        flex.current.itemsSource = createItemsSource(itemsCount);
    };
    const exportToExcel = () => {
        const preparing = isExcelPreparing;
        const exporting = isExcelExporting;
        const resetState = () => {
            setIsExcelPreparing(false);
            setIsExcelExporting(false);
            setExcelProgress(0);
        };
        if (!preparing && !exporting) {
            setIsExcelPreparing(true);
            exportService.startExcelExport(flex.current, () => {
                console.log('Export to Excel completed');
                resetState();
            }, (err) => {
                console.error(`Export to Excel failed: ${err}`);
                resetState();
            }, (prg) => {
                setIsExcelPreparing(false);
                setIsExcelExporting(false);
                setExcelProgress(prg);
            });
            console.log('Export to Excel started');
        }
        else {
            exportService.cancelExcelExport(() => {
                console.log('Export to Excel canceled');
                resetState();
            });
        }
    };
    const exportToPdf = () => {
        exportService.exportToPdf(flex.current, {
            countryMap: countryMap.current,
            colorMap: colorMap.current,
            historyCellTemplate: historyCellTemplate.current,
        });
    };
    const createItemsSource = (counter) => {
        const data = dataService.getData(counter || 10);
        const view = new wjCore.CollectionView(data, {
            getError: (item, prop) => {
                const displayName = flex.current.columns.getColumn(prop).header;
                return dataService.validate(item, prop, displayName);
            }
        });
        view.collectionChanged.addHandler((s, e) => {
            // initializes new added item with a history data
            if (e.action === wjCore.NotifyCollectionChangedAction.Add) {
                e.item.history = dataService.getHistoryData();
                e.item.id = lastId.current;
                lastId.current++;
            }
        });
        return view;
    };
    return (<main className="container-fluid">
      <div className="row">
        <div className="toolbar-item col-sm-3 col-md-5">
          <FlexGridSearch ref={theSearch} placeholder="Search" cssMatch=""/>
        </div>
        <div className="toolbar-item col-sm-3 col-md-3">
          <div className="input-group">
            <span className="input-group-addon">Items:</span>
            <select className="form-control" value={itemsCount} onChange={itemsCountChanged} aria-label="Data Size">
              <option value="5">5</option>
              <option value="50">50</option>
              <option value="500">500</option>
              <option value="5000">5,000</option>
              <option value="50000">50,000</option>
              <option value="100000">100,000</option>
            </select>
          </div>
        </div>
        <div className="toolbar-item col-sm-3 col-md-2">
          <button className="btn btn-default btn-block" disabled={isExcelPreparing} onClick={exportToExcel}>
            {isExcelExporting ? `Cancel (${excelProgress}% done)` : 'Export To Excel'}
          </button>
        </div>
        <div className="toolbar-item col-sm-3 col-md-2">
          <button className="btn btn-default btn-block" onClick={exportToPdf}>Export To PDF</button>
        </div>
      </div>
      <FlexGridGroupPanel grid={flex.current} placeholder={"Drag columns here to create groups"}/>
      <FlexGrid ref={theGrid} autoGenerateColumns={false} allowAddNew allowDelete allowPinning="SingleColumn" newRowAtTop showMarquee selectionMode="MultiRange" validateEdits={false} initialized={gridInitialized}>
        <FlexGridFilter />
        <FlexGridColumn header="ID" binding="id" width={70} isReadOnly={true}/>
        <FlexGridColumn header="Date" binding="date" format="MMM d yyyy" isRequired={false} width={130} editor={dateEditor.current}/>
        <FlexGridColumn header="Country" binding="countryId" dataMap={countryMap.current} width={145}>
          <FlexGridCellTemplate cellType="Cell" template={countryCellTemplate}/>
        </FlexGridColumn>
        <FlexGridColumn header="Price" binding="price" format="c" isRequired={false} width={100}/>
        <FlexGridColumn header="History" binding="history" align="center" width={180} allowSorting={false} cellTemplate={historyCellTemplate.current}/>
        <FlexGridColumn header="Change" binding="change" align="right" width={115}>
          <FlexGridCellTemplate cellType="Cell" template={changeCellTemplate}/>
        </FlexGridColumn>
        <FlexGridColumn header="Rating" binding="rating" align="center" width={180} cssClass="cell-rating" cellTemplate={ratingCellTemplate.current}/>
        <FlexGridColumn header="Time" binding="time" format="HH:mm" isRequired={false} width={95} editor={timeEditor.current}>
        </FlexGridColumn>
        <FlexGridColumn header="Color" binding="colorId" dataMap={colorMap.current} width={145}>
          <FlexGridCellTemplate cellType="Cell" template={colorCellTemplate}/>
        </FlexGridColumn>
        <FlexGridColumn header="Product" binding="productId" dataMap={productMap.current} width={145}/>
        <FlexGridColumn header="Discount" binding="discount" format="p0" width={130}/>
        <FlexGridColumn header="Active" binding="active" width={100}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
