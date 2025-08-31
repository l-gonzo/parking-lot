(function (global) {
    System.config({
        transpiler: './../../plugin-typescript.js',
        typescriptOptions: {
            //tsconfig: true
            allowJs: true,
            target: 'ES5',
            module: 'system'
        },
        meta: {
            'typescript': {
              "exports": "ts"
            },
            '*.css': { loader: 'css' }
        },
        paths: {
            // paths serve as alias
            'npm:': '../../node_modules/'
        },
        // map tells the System loader where to look for things
        map: {
            '@mescius/wijmo': 'npm:@mescius/wijmo/index.js',
            '@mescius/wijmo.grid.pdf': 'npm:@mescius/wijmo.grid.pdf/index.js',
            '@mescius/wijmo.pdf': 'npm:@mescius/wijmo.pdf/index.js',
            '@mescius/wijmo.viewer': 'npm:@mescius/wijmo.viewer/index.js',
            'typescript': 'npm:typescript/lib/typescript.js',
            'xmldom': 'npm:xmldom/lib/dom-parser.js'
        },
        // packages tells the System loader how to load when no filename and/or no extension
        packages: {
            '../../node_modules': {
                defaultExtension: 'js'
            },
            './': {
                defaultExtension: 'ts'
            }
        }
    });
})(this);
