// ES5 only!
declare var System: any;
declare function importScripts(...scripts: string[]): void;
declare function postMessage(message: any, transfer?: Transferable[]): void;
//
importScripts('https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.40/system.src.js', './systemjs.config.js');
//
addEventListener('message', function (e) {
    if (e.data.url) {
        System.import(e.data.url).then(function () {
            postMessage('#ready#');
        });
    }
});