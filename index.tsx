import * as React from "react";
import * as ReactDOM from "react-dom";
import { createStore, applyMiddleware } from "redux";
import { Provider } from "react-redux";
import logger from "redux-logger";

import IndexReducer from "./reducers/index-reducer";
import App from "./components/app";

const middleware = applyMiddleware(logger);
const store = createStore(IndexReducer, middleware);

ReactDOM.render(
    <Provider store={store}>
        <App />
    </Provider>,
    document.getElementById("app")
);
