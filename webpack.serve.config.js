const config = require('./webpack.config.js');
const path = require('path');

config.entry = {main: './src/demo/index.js'};
config.output = {
    filename: 'output.js',
    path: path.resolve(__dirname),
};
config.devServer = {
    host: '127.0.0.1',
    static: {directory: __dirname},
    devMiddleware: {publicPath: '/my_jsxgraph_component/'},
};
config.mode = 'development';
config.externals = undefined; // eslint-disable-line
config.devtool = 'inline-source-map';
module.exports = config;
