export function getData(levels = 1, nodePerLevel = 5, startCount = 0) {
    var cnt = nodePerLevel,
        levels = levels,
        nodes = [];
    for (var i = 0; i < cnt; i++) {
        nodes.push(getNode(0, startCount + i, cnt, levels));
    }
    return nodes;
}
function getNode(level, id, cnt, levels) {
    // create parent node
    var node = {
        header: 'Node ' + (level + 1) + '.' + (id + 1),
    };
    // create child nodes
    if (level < levels - 1) {
        node.items = [];
    }
    // done
    return node;
}
