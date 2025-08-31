var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
        this.tv.lazyLoadFunction = (node, callback) => this.customLazyLoad(node, callback);
        tv.addEventListener(tv.hostElement, 'scroll', () => this.handleScroll());
    }
    /**
     * Gets the offset of the provided element from the reference parent node.
     * @param node The DOM node to calculate offset of.
     * @param refNode The ancestor node from which offset needs to be calculated.
     * @returns Object containing top and left offsets.
     */
    getOffsetFromAncestor(node, refNode) {
        let nTop = 0, nLeft = 0, rTop = 0, rLeft = 0;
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
    /**
     * Determines if more nodes can be loaded based on the current nodelist's position.
     * @param nodeList The DOM element representing the nodelist.
     * @returns Boolean indicating whether more nodes can be loaded.
     */
    canLoadMoreNodes(nodeList) {
        if (nodeList.getAttribute('wj-part') === 'root') {
            const scrollableHeight = this.tv.hostElement.scrollHeight - this.tv.hostElement.clientHeight;
            const curScroll = this.tv.hostElement.scrollTop;
            return scrollableHeight - curScroll < 100;
        }
        else {
            const listBounds = this.getOffsetFromAncestor(nodeList, this.tv.hostElement);
            const listHeight = nodeList.clientHeight || nodeList.scrollHeight;
            const tvHeight = this.tv.hostElement.clientHeight;
            const listTop = listBounds.top - this.tv.hostElement.scrollTop;
            const listBottom = listTop + listHeight;
            return listBottom < tvHeight + 100;
        }
    }
    /**
     * Finds the currently opened nodelist near the bottom of the treeview.
     * @returns The current nodelist or null if not found.
     */
    getCurrentNodeList() {
        const tvOffset = this.getOffsetFromAncestor(this.tv.hostElement, document.documentElement);
        const compStyle = getComputedStyle(this.tv.hostElement);
        const treeBottom = this.tv.hostElement.clientHeight +
            tvOffset.top -
            parseInt(compStyle.paddingBottom) -
            1;
        const treeRight = this.tv.hostElement.clientWidth +
            tvOffset.left -
            parseInt(compStyle.paddingRight) -
            1;
        const node = document.elementFromPoint(treeRight, treeBottom);
        const nodeList = wjCore.closestClass(node, 'wj-nodelist');
        return nodeList || null;
    }
    /**
     * Checks if the node element has more child nodes to load.
     * @param nodeEl The DOM element of the node to check.
     * @returns Boolean indicating whether more nodes are available to load.
     */
    hasMoreNodes(nodeEl) {
        const lastLoaded = nodeEl['_curAdded'];
        const allChilds = nodeEl['_allNodes'];
        return lastLoaded < allChilds.length;
    }
    /**
     * Loads more nodes into the node list.
     * @param nodeEl The DOM element of the node where nodes will be added.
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
        nodeEl['_curAdded'] = lastLoaded + curItems.length;
    }
    /**
     * Custom lazy load function to extend functionality.
     * @param node The node being loaded.
     * @param callback The callback to execute after loading.
     */
    customLazyLoad(node, callback) {
        this.actualLoad(node, (data) => {
            if (data && data.length) {
                const initial = data.slice(0, this.pageSize);
                node.element['_allNodes'] = data;
                node.element['_curAdded'] = this.pageSize;
                callback(initial);
                const nodeList = node.element.nextElementSibling;
                while (this.canLoadMoreNodes(nodeList) &&
                    this.hasMoreNodes(node.element)) {
                    this.loadMore(node.element);
                }
            }
        });
    }
    /**
     * Handles the scroll event and loads more nodes if necessary.
     */
    handleScroll() {
        return __awaiter(this, void 0, void 0, function* () {
            const nodeList = this.getCurrentNodeList();
            if (nodeList &&
                nodeList.getAttribute('wj-part') !== 'root' &&
                this.canLoadMoreNodes(nodeList) &&
                this.hasMoreNodes(nodeList.previousSibling)) {
                // Child node
                this.loadMore(nodeList.previousSibling);
            }
            else if (this.canLoadMoreNodes(this.tv.hostElement.firstChild)) {
                // Load more data at root level (Infinite Scrolling)
                if (this.loadMoreDataFn) {
                    // Await the async data load function
                    const moreData = yield this.loadMoreDataFn(this.tv);
                    this.tv.expandOnLoad = false;
                    for (let i = 0; i < moreData.length; i++) {
                        this.tv.itemsSource.push(moreData[i]);
                        this.tv['_addItem'](this.tv._root, 0, moreData[i]);
                    }
                }
            }
        });
    }
}
