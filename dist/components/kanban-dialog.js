"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const React = require("react");
const react_redux_1 = require("react-redux");
const Dialog_1 = require("@material-ui/core/Dialog");
const DialogActions_1 = require("@material-ui/core/DialogActions");
const DialogContent_1 = require("@material-ui/core/DialogContent");
const DialogTitle_1 = require("@material-ui/core/DialogTitle");
const TextField_1 = require("@material-ui/core/TextField");
const InputLabel_1 = require("@material-ui/core/InputLabel");
const MenuItem_1 = require("@material-ui/core/MenuItem");
const FormControl_1 = require("@material-ui/core/FormControl");
const Select_1 = require("@material-ui/core/Select");
const Button_1 = require("@material-ui/core/Button");
const OverlayActions = require("../actions/overlay-actions");
const DraftActions = require("../actions/draft-actions");
const CardActions = require("../actions/card-actions");
const mapStateToProps = (state) => {
    return {
        draft: state.draft,
        overlayState: state.overlayState
    };
};
const mapDispatchToProps = (dispatch) => {
    return {
        closeDialog: () => dispatch(OverlayActions.closeDialog()),
        updateDraft: (field, value) => dispatch(DraftActions.updateDraft(field, value)),
        clearDraft: () => dispatch(DraftActions.clearDraft()),
        addCard: (cardObj) => dispatch(CardActions.addCard(cardObj)),
        editCard: (cardObj) => dispatch(CardActions.editCard(cardObj))
    };
};
const KanbanDialog = react_redux_1.connect(mapStateToProps, mapDispatchToProps)(({ draft, overlayState, closeDialog, updateDraft, clearDraft, addCard, editCard }) => {
    const cardId = draft.get("id");
    const title = draft.get("title");
    const description = draft.get("description");
    const status = draft.get("status");
    return (React.createElement(Dialog_1.default, { open: overlayState.get("showDialog"), onClose: () => closeDialog() },
        React.createElement(DialogTitle_1.default, null, "Add/Edit Card"),
        React.createElement(DialogContent_1.default, null,
            React.createElement(FormControl_1.default, { fullWidth: true },
                React.createElement(InputLabel_1.default, { htmlFor: "status" }, "Status"),
                React.createElement(Select_1.default, { value: status, onChange: (evt) => updateDraft("status", evt.target.value), inputProps: { id: "status" }, fullWidth: true },
                    React.createElement(MenuItem_1.default, { value: "to-do" }, "To Do"),
                    React.createElement(MenuItem_1.default, { value: "in-progress" }, "In Progress"),
                    React.createElement(MenuItem_1.default, { value: "done" }, "Done"))),
            React.createElement(TextField_1.default, { label: "Title", value: title, onChange: (evt) => updateDraft("title", evt.target.value), margin: "normal", fullWidth: true }),
            React.createElement(TextField_1.default, { label: "Description", value: description, onChange: (evt) => updateDraft("description", evt.target.value), margin: "normal", fullWidth: true, multiline: true, rows: "4" })),
        React.createElement(DialogActions_1.default, null,
            React.createElement(Button_1.default, { color: "primary", size: "large", onClick: () => {
                    if (cardId) {
                        editCard({
                            id: cardId,
                            title: title,
                            description: description,
                            status: status
                        });
                    }
                    else {
                        addCard({
                            id: cardId,
                            title: title,
                            description: description,
                            status: status
                        });
                    }
                    clearDraft();
                    closeDialog();
                } }, "Save"))));
});
exports.default = KanbanDialog;
//# sourceMappingURL=kanban-dialog.js.map