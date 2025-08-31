import * as wjNav from '@mescius/wijmo.nav';
import * as wjCore from '@mescius/wijmo';

export class PartialNodeLoader {
    constructor(tv, pageSize = 10, dataFn) {
        this.tv = tv;
        this.pageSize = pageSize;
        this.actualLoad = tv.lazyLoadFunction;
        this.loadMoreDataFn = dataFn;

        if (!this.actualLoad) {
            // Lazy load not enabled
            return;
        }

        this.tv.lazyLoadFunction = (node, callback) =>
            this.customLazyLoad(node, callback);
        tv.addEventListener(tv.hostElement, 'scroll', () => this.handleScroll());
    }

    /**
     * Gets the offset of the provided element from the reference parent node.
     * @param {HTMLElement} node The DOM node to calculate offset of.
     * @param {HTMLElement} refNode The ancestor node from which offset needs to be calculated.
     */
    getOffsetFromAncestor(node, refNode) {
        let nTop = 0,
            nLeft = 0,
            rTop = 0,
            rLeft = 0;

        // Calculate node offset
        while (node) {
            nLeft += node.offsetLeft;
            nTop += node.offsetTop;
            node = node.offsetParent;
        }

        // Calculate refNode offset
        while (refNode) {
            rLeft += refNode.offsetLeft;
            rTop += refNode.offsetTop;
            refNode = refNode.offsetParent;
        }

        return {
            top: nTop - rTop,
            left: nLeft - rLeft,
        };
    }

    /** determine if we need to add more nodes in the current nodelist
     * allow add more, if complete list is in view or near bottom edge of treeview
     * @param tv: treeview that contains the nodelist
     * @param nodeList: node-list to check
     */
    canLoadMoreNodes(nodeList) {
        if (nodeList.getAttribute('wj-part') === 'root') {
            const scrollableHeight =
                this.tv.hostElement.scrollHeight - this.tv.hostElement.clientHeight;
            const curScroll = this.tv.hostElement.scrollTop;
            return scrollableHeight - curScroll < 100;
        } else {
            const listBounds = this.getOffsetFromAncestor(
                nodeList,
                this.tv.hostElement
            );
            const listHeight = nodeList.clientHeight || nodeList.scrollHeight;
            const tvHeight = this.tv.hostElement.clientHeight;
            const listTop = listBounds.top - this.tv.hostElement.scrollTop;
            const listBottom = listTop + listHeight;
            return listBottom < tvHeight + 100;
        }
    }

    /** get currently opened node list near bottom of treeview
     * @param tv: treeview for which to find node-list
     */
    getCurrentNodeList() {
        const tvOffset = this.getOffsetFromAncestor(
            this.tv.hostElement,
            document.documentElement
        );
        const compStyle = getComputedStyle(this.tv.hostElement);
        const treeBottom =
            this.tv.hostElement.clientHeight +
            tvOffset.top -
            parseInt(compStyle.paddingBottom) -
            1;
        const treeRight =
            this.tv.hostElement.clientWidth +
            tvOffset.left -
            parseInt(compStyle.paddingRight) -
            1;

        const node = document.elementFromPoint(treeRight, treeBottom);
        const nodeList = wjCore.closestClass(node, 'wj-nodelist');

        return nodeList || null;
    }

    /** generaic function to add load more btn
     * @param tv: treeview instance
     * @param pageSize: number of nodes to load on each click
     */
    hasMoreNodes(nodeEl) {
        const lastLoaded = nodeEl['_curAdded'];
        const allChilds = nodeEl['_allNodes'];
        return lastLoaded < allChilds.length;
    }

    /**
     * Loads more nodes into the node list.
     * @param {HTMLElement} nodeEl The DOM element of the clicked node.
     */
    loadMore(nodeEl) {
        const lastLoaded = nodeEl['_curAdded'];
        const allChilds = nodeEl['_allNodes'];
        const curItems = allChilds.slice(lastLoaded, lastLoaded + this.pageSize);

        if (curItems.length) {
            const node = new wjNav.TreeNode(this.tv, nodeEl);
            curItems.forEach((item) => {
                node.addChildNode((node.nodes || []).length, item);
            });
        }

        nodeEl['_curAdded'] = nodeEl['_curAdded'] + curItems.length;
    }

    /**
     * override user provided load function with custom function for added functionality
     * @param {HTMLElement} node The node being loaded.
     * @param {Function} callback The callback to execute after loading.
     */
    customLazyLoad(node, callback) {
        this.actualLoad(node, (data) => {
            if (data && data.length) {
                const initial = data.slice(0, this.pageSize);
                node.element['_allNodes'] = data;
                node.element['_curAdded'] = this.pageSize;
                callback(initial);
                const nodeList = node.element.nextElementSibling;

                while (
                    this.canLoadMoreNodes(nodeList) &&
                    this.hasMoreNodes(node.element)
                ) {
                    this.loadMore(node.element);
                }
            }
        });
    }

    /**
     * Handles the scroll event and loads more nodes if necessary.
     */
    async handleScroll() {
        const nodeList = this.getCurrentNodeList();
        if (
            nodeList &&
            nodeList.getAttribute('wj-part') !== 'root' &&
            this.canLoadMoreNodes(nodeList) &&
            this.hasMoreNodes(nodeList.previousSibling)
        ) {
            // Child node
            this.loadMore(nodeList.previousSibling);
        } else if (this.canLoadMoreNodes(this.tv.hostElement.firstElementChild)) {
            // Load more data at root level (Infinite Scrolling)
            if (this.loadMoreDataFn) {
                // Await the async data load function
                const moreData = await this.loadMoreDataFn(this.tv);
                this.tv.expandOnLoad = false;
                for (let i = 0; i < moreData.length; i++) {
                    this.tv.itemsSource.push(moreData[i]);
                    this.tv['_addItem'](this.tv._root, 0, moreData[i]);
                }
            }
        }
    }
}
