//
importScripts('../../node_modules/core-js/client/shim.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.21.5/system.src.js', './systemjs.config.js');
//
addEventListener('message', function (e) {
    if (e.data.url) {
        System.import(e.data.url).then(function () {
            postMessage('#ready#');
        });
    }
});
