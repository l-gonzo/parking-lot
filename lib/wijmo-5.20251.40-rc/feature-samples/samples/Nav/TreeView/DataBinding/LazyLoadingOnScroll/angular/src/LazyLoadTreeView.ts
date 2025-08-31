import * as wjNav from '@mescius/wijmo.nav';
import * as wjCore from '@mescius/wijmo';

export class PartialNodeLoader {
    private tv: wjNav.TreeView;
    private pageSize: number;
    private actualLoad: Function;
    private loadMoreDataFn: Function;

    constructor(tv: wjNav.TreeView, pageSize: number = 10, dataFn: (treeView: wjNav.TreeView) => Promise<any[]>) {
        this.tv = tv;
        this.pageSize = pageSize;
        this.actualLoad = tv.lazyLoadFunction;
        this.loadMoreDataFn = dataFn;

        if (!this.actualLoad) {
            // Lazy load not enabled
            return;
        }
        (this.tv as any).lazyLoadFunction = (
            node: HTMLElement,
            callback: Function
        ) => this.customLazyLoad(node, callback);
        tv.addEventListener(tv.hostElement, 'scroll', () => this.handleScroll());
    }

    /**
     * Gets the offset of the provided element from the reference parent node.
     * @param node The DOM node to calculate offset of.
     * @param refNode The ancestor node from which offset needs to be calculated.
     * @returns Object containing top and left offsets.
     */
    getOffsetFromAncestor(
        node: HTMLElement | null,
        refNode: HTMLElement | null
    ): { top: number; left: number } {
        let nTop = 0,
            nLeft = 0,
            rTop = 0,
            rLeft = 0;

        // Calculate node offset
        while (node) {
            nLeft += node.offsetLeft;
            nTop += node.offsetTop;
            node = node.offsetParent as HTMLElement;
        }

        // Calculate refNode offset
        while (refNode) {
            rLeft += refNode.offsetLeft;
            rTop += refNode.offsetTop;
            refNode = refNode.offsetParent as HTMLElement;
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
    canLoadMoreNodes(nodeList: HTMLElement): boolean {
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

    /**
     * Finds the currently opened nodelist near the bottom of the treeview.
     * @returns The current nodelist or null if not found.
     */
    getCurrentNodeList(): HTMLElement | null {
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

        const node = document.elementFromPoint(
            treeRight,
            treeBottom
        ) as HTMLElement;
        const nodeList = (wjCore as any).closestClass(
            node,
            'wj-nodelist'
        ) as HTMLElement;

        return nodeList || null;
    }

    /**
     * Checks if the node element has more child nodes to load.
     * @param nodeEl The DOM element of the node to check.
     * @returns Boolean indicating whether more nodes are available to load.
     */
    hasMoreNodes(nodeEl: any): boolean {
        const lastLoaded = nodeEl['_curAdded'] as number;
        const allChilds = nodeEl['_allNodes'] as any[];
        return lastLoaded < allChilds.length;
    }

    /**
     * Loads more nodes into the node list.
     * @param nodeEl The DOM element of the node where nodes will be added.
     */
    loadMore(nodeEl: any): void {
        const lastLoaded = nodeEl['_curAdded'] as number;
        const allChilds = nodeEl['_allNodes'] as any[];
        const curItems = allChilds.slice(lastLoaded, lastLoaded + this.pageSize);

        if (curItems.length) {
            const node = new (wjNav as any).TreeNode(this.tv, nodeEl);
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
    customLazyLoad(node: any, callback: Function): void {
        this.actualLoad(node, (data: any[]) => {
            if (data && data.length) {
                const initial = data.slice(0, this.pageSize);
                node.element['_allNodes'] = data;
                node.element['_curAdded'] = this.pageSize;
                callback(initial);
                const nodeList = node.element.nextElementSibling as HTMLElement;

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
    async handleScroll(): Promise<void> {
        const nodeList = this.getCurrentNodeList();
        if (
            nodeList &&
            nodeList.getAttribute('wj-part') !== 'root' &&
            this.canLoadMoreNodes(nodeList) &&
            this.hasMoreNodes(nodeList.previousSibling as HTMLElement)
        ) {
            // Child node
            this.loadMore(nodeList.previousSibling as HTMLElement);
        } else if (
            this.canLoadMoreNodes(this.tv.hostElement.firstChild as HTMLElement)
        ) {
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
