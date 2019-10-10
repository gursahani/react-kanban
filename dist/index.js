"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const ReactDOM = require("react-dom");
const redux_1 = require("redux");
const react_redux_1 = require("react-redux");
const redux_logger_1 = require("redux-logger");
const index_reducer_1 = require("./reducers/index-reducer");
const app_1 = require("./components/app");
const middleware = redux_1.applyMiddleware(redux_logger_1.default);
const store = redux_1.createStore(index_reducer_1.default, middleware);
ReactDOM.render(React.createElement(react_redux_1.Provider, { store: store },
    React.createElement(app_1.default, null)), document.getElementById("app"));
//# sourceMappingURL=index.js.map