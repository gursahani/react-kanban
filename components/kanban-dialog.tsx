import * as React from "react";
import { connect } from "react-redux";

import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import TextField from "@material-ui/core/TextField";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import Button from "@material-ui/core/Button";

import { AppState } from "./app";
import { ICard } from "../data/card";
import { Draft } from "../reducers/draft-reducer";
import * as OverlayActions from "../actions/overlay-actions";
import * as DraftActions from "../actions/draft-actions";
import * as CardActions from "../actions/card-actions";
import { OverlayState } from "../reducers/overlay-reducer";

const mapStateToProps = (state: AppState) => {
    return {
        draft: state.draft,
        overlayState: state.overlayState
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {
        closeDialog: () => dispatch(OverlayActions.closeDialog()),
        updateDraft: (field: string, value: string) =>
            dispatch(DraftActions.updateDraft(field, value)),
        clearDraft: () => dispatch(DraftActions.clearDraft()),
        addCard: (cardObj: ICard) => dispatch(CardActions.addCard(cardObj)),
        editCard: (cardObj: ICard) => dispatch(CardActions.editCard(cardObj))
    };
};

const KanbanDialog = connect(
    mapStateToProps,
    mapDispatchToProps
)(
    ({
        draft,
        overlayState,
        closeDialog,
        updateDraft,
        clearDraft,
        addCard,
        editCard
    }) => {
        const cardId: string = (draft as Draft).get("id");
        const title: string = (draft as Draft).get("title");
        const description: string = (draft as Draft).get("description");
        const status: string = (draft as Draft).get("status");
        return (
            <Dialog
                open={(overlayState as OverlayState).get("showDialog")}
                onClose={() => (closeDialog as any)()}
            >
                <DialogTitle>Add/Edit Card</DialogTitle>
                <DialogContent>
                    <FormControl fullWidth={true}>
                        <InputLabel htmlFor="status">Status</InputLabel>
                        <Select
                            value={status}
                            onChange={(evt: any) =>
                                (updateDraft as any)(
                                    "status",
                                    (evt.target as any).value
                                )
                            }
                            inputProps={{ id: "status" }}
                            fullWidth={true}
                        >
                            <MenuItem value="to-do">To Do</MenuItem>
                            <MenuItem value="in-progress">In Progress</MenuItem>
                            <MenuItem value="done">Done</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField
                        label="Title"
                        value={title}
                        onChange={(evt: any) =>
                            (updateDraft as any)(
                                "title",
                                (evt.target as any).value
                            )
                        }
                        margin="normal"
                        fullWidth={true}
                    />
                    <TextField
                        label="Description"
                        value={description}
                        onChange={(evt: any) =>
                            (updateDraft as any)(
                                "description",
                                (evt.target as any).value
                            )
                        }
                        margin="normal"
                        fullWidth={true}
                        multiline={true}
                        rows="4"
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        color="primary"
                        size="large"
                        onClick={() => {
                            if (cardId) {
                                (editCard as any)({
                                    id: cardId,
                                    title: title,
                                    description: description,
                                    status: status
                                });
                            } else {
                                (addCard as any)({
                                    id: cardId,
                                    title: title,
                                    description: description,
                                    status: status
                                });
                            }
                            (clearDraft as any)();
                            (closeDialog as any)();
                        }}
                    >
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        );
    }
);

export default KanbanDialog;
