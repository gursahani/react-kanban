"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const react_dnd_1 = require("react-dnd");
const react_dnd_html5_backend_1 = require("react-dnd-html5-backend");
const Container_1 = require("@material-ui/core/Container");
const Typography_1 = require("@material-ui/core/Typography");
const kanban_board_1 = require("./kanban-board");
const kanban_dialog_1 = require("./kanban-dialog");
const App = ({}) => (React.createElement(react_dnd_1.DndProvider, { backend: react_dnd_html5_backend_1.default },
    React.createElement(Container_1.default, null,
        React.createElement(Typography_1.default, { variant: "h3", gutterBottom: true, color: "primary" }, "Kanban Board"),
        React.createElement(kanban_board_1.default, null),
        React.createElement(kanban_dialog_1.default, null))));
exports.default = App;
//# sourceMappingURL=app.js.map