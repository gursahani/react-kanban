"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const react_redux_1 = require("react-redux");
const react_dnd_1 = require("react-dnd");
const item_types_1 = require("../data/item-types");
const Card_1 = require("@material-ui/core/Card");
const CardActions_1 = require("@material-ui/core/CardActions");
const CardContent_1 = require("@material-ui/core/CardContent");
const IconButton_1 = require("@material-ui/core/IconButton");
const Edit_1 = require("@material-ui/icons/Edit");
const Clear_1 = require("@material-ui/icons/Clear");
const KeyboardArrowRight_1 = require("@material-ui/icons/KeyboardArrowRight");
const KeyboardArrowDown_1 = require("@material-ui/icons/KeyboardArrowDown");
const Typography_1 = require("@material-ui/core/Typography");
const InteractionActions = require("../actions/interaction-actions");
const DraftActions = require("../actions/draft-actions");
const OverlayActions = require("../actions/overlay-actions");
const card_actions_1 = require("../actions/card-actions");
const mapStateToProps = (state, ownProps) => {
    return {
        card: ownProps.card,
        interaction: state.interaction
    };
};
const mapDispatchToProps = (dispatch) => {
    return {
        openDraft: (cardObj) => dispatch(DraftActions.openDraft(cardObj)),
        openDialog: () => dispatch(OverlayActions.openDialog()),
        toggleCollapse: (cardId) => dispatch(InteractionActions.toggleCollapse(cardId)),
        updateCardStatus: (cardId, status) => dispatch(card_actions_1.updateCardStatus(cardId, status))
    };
};
const KanbanCard = react_redux_1.connect(mapStateToProps, mapDispatchToProps)(({ card, interaction, openDraft, openDialog, toggleCollapse, updateCardStatus }) => {
    const cardId = card.get("id");
    const title = card.get("title");
    const description = card.get("description");
    const status = card.get("status");
    const collapse = interaction.get(cardId);
    const [collectedProps, drag] = react_dnd_1.useDrag({
        item: {
            cardId: cardId,
            type: item_types_1.default.CARD
        },
        end: (item, monitor) => {
            const dropResult = monitor.getDropResult();
            updateCardStatus(item.cardId, dropResult.status);
        },
        collect: (monitor) => {
            return {
                isDragging: monitor.isDragging()
            };
        }
    });
    return (React.createElement(Card_1.default, { ref: drag, style: {
            marginBottom: "20px",
            marginRight: "20px",
            opacity: collectedProps.isDragging ? 0.3 : 1
        } },
        React.createElement(CardContent_1.default, null,
            React.createElement(Typography_1.default, { variant: "h6", gutterBottom: true, onClick: () => toggleCollapse(cardId) },
                collapse ? React.createElement(KeyboardArrowRight_1.default, null) : React.createElement(KeyboardArrowDown_1.default, null),
                title),
            collapse ? null : React.createElement(Typography_1.default, null, description)),
        React.createElement(CardActions_1.default, null,
            React.createElement(IconButton_1.default, { style: { marginLeft: "auto" }, onClick: () => {
                    openDialog();
                    openDraft({
                        id: cardId,
                        title: title,
                        description: description,
                        status: status
                    });
                } },
                React.createElement(Edit_1.default, null)),
            React.createElement(IconButton_1.default, null,
                React.createElement(Clear_1.default, null)))));
});
exports.default = KanbanCard;
//# sourceMappingURL=kanban-card.js.map