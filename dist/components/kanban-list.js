"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const react_dnd_1 = require("react-dnd");
const item_types_1 = require("../data/item-types");
const Grid_1 = require("@material-ui/core/Grid");
const Typography_1 = require("@material-ui/core/Typography");
const kanban_card_1 = require("./kanban-card");
const KanbanList = ({ title, status, cards }) => {
    const [collectedProps, drop] = react_dnd_1.useDrop({
        accept: item_types_1.default.CARD,
        drop: (item) => {
            return {
                status: status
            };
        },
        collect: (monitor) => {
            return {
                canDrop: monitor.canDrop(),
                isOver: monitor.isOver()
            };
        }
    });
    let gridStyle = {};
    if (collectedProps.canDrop) {
        if (collectedProps.isOver) {
            gridStyle = {
                backgroundColor: "green"
            };
        }
        else {
            gridStyle = {
                borderStyle: "dashed",
                borderWidth: "1px",
                borderColor: "red"
            };
        }
    }
    return (React.createElement(Grid_1.default, { item: true, md: 4, ref: drop, style: gridStyle },
        React.createElement(Typography_1.default, { variant: "h5", gutterBottom: true }, title),
        cards
            .map((card) => {
            return React.createElement(kanban_card_1.default, { key: card.id, card: card });
        })
            .toArray()));
};
exports.default = KanbanList;
//# sourceMappingURL=kanban-list.js.map