"use strict";
exports.__esModule = true;
var React = require("react");
var ReactDOM = require("react-dom");
var redux_1 = require("redux");
var react_redux_1 = require("react-redux");
var redux_logger_1 = require("redux-logger");
var index_reducer_1 = require("./reducers/index-reducer");
var app_1 = require("./components/app");
var middleware = redux_1.applyMiddleware(redux_logger_1["default"]);
var store = redux_1.createStore(index_reducer_1["default"], middleware);
ReactDOM.render(<react_redux_1.Provider store={store}>
        <app_1["default"] />
    </react_redux_1.Provider>, document.getElementById("app"));
