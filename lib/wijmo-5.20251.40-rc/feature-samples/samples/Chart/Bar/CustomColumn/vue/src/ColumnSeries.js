import { asNumber } from '@mescius/wijmo';
import { FlexChart, Series, RenderEventArgs, _RectArea, ChartType } from '@mescius/wijmo.chart';

/**
 * Column series with extended customization options.
 */
export class ColumnSeries extends Series {
    constructor(options) {
        super();
        this._width = 1;
        this._offset = 0;
        this._chartType = ChartType.Column;
        this.rendered.addHandler(this._rendered.bind(this));
        this.initialize(options);
    }

    /**
     * Gets or sets the relative column offset from the original position.
     * Default value is 0.
     */
    get offset() {
        return this._offset;
    }
    set offset(value) {
        if (value !== this._offset) {
            this._offset = asNumber(value, true);
            this._invalidate();
        }
    }

    /**
     * Gets or sets the relative column width comparing with the original width.
     * Default value is 1, the width is the same as original.
     */
    get width() {
        return this._width;
    }
    set width(value) {
        if (value !== this._width && value >= 0) {
            this._width = asNumber(value, true);
            this._invalidate();
        }
    }

    _rendered(sender, args) {
        const len = this._getLength();
        const si = this.__chart.series.indexOf(this);
        const map = this._plotter.hitTester._map[si];

        for (let i = 0; i < len; i++) {
            const rect = this.getPlotElement(i);
            if (rect && rect.nodeName === 'rect') {
                // change offset
                if (this.offset !== 0) {
                    let x = +rect.getAttribute('x');
                    let w = +rect.getAttribute('width');
                    rect.setAttribute('x', (x + w * this.offset).toString());
                }

                // change width
                if (this.width !== 1) {
                    let w = +rect.getAttribute('width');
                    rect.setAttribute('width', (w * this.width).toString());
                }

                // update hit test data
                let area = map[i];
                if (area && area.rect) {
                    area.rect.left = +rect.getAttribute('x');
                    area.rect.width = +rect.getAttribute('width');
                }
            }
        }
    }
}
