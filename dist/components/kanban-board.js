"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const react_redux_1 = require("react-redux");
const Grid_1 = require("@material-ui/core/Grid");
const FAB_1 = require("@material-ui/core/FAB");
const Add_1 = require("@material-ui/icons/Add");
const OverlayActions = require("../actions/Overlay-actions");
const kanban_list_1 = require("./kanban-list");
const mapStateToProps = (state) => {
    return {
        cards: state.cards
    };
};
const mapDispatchToProps = (dispatch) => {
    return {
        openDialog: () => dispatch(OverlayActions.openDialog())
    };
};
const KanbanBoard = react_redux_1.connect(mapStateToProps, mapDispatchToProps)(({ cards, openDialog }) => (React.createElement(Grid_1.default, { container: true, spacing: 24 },
    React.createElement(kanban_list_1.default, { key: "to-do", title: "To Do", status: "to-do", cards: cards.filter((card) => card.get("status") === "to-do") }),
    React.createElement(kanban_list_1.default, { key: "in-progress", title: "In Progress", status: "in-progress", cards: cards.filter((card) => card.get("status") === "in-progress") }),
    React.createElement(kanban_list_1.default, { key: "done", title: "Done", status: "done", cards: cards.filter((card) => card.get("status") === "done") }),
    React.createElement(FAB_1.default, { color: "primary", style: {
            position: "fixed",
            bottom: "30px",
            right: "30px"
        }, onClick: () => openDialog() },
        React.createElement(Add_1.default, null)))));
exports.default = KanbanBoard;
//# sourceMappingURL=kanban-board.js.map