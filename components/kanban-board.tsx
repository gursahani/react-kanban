import * as React from "react";
import * as Immutable from "immutable";
import { connect } from "react-redux";

import Grid from "@material-ui/core/Grid";
import FAB from "@material-ui/core/FAB";
import AddIcon from "@material-ui/icons/Add";

import * as OverlayActions from "../actions/Overlay-actions";
import { Card } from "../data/card";
import { AppState } from "./app";
import KanbanList from "./kanban-list";

const mapStateToProps = (state: AppState) => {
    return {
        cards: state.cards
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {
        openDialog: () => dispatch(OverlayActions.openDialog())
    };
};

const KanbanBoard = connect(
    mapStateToProps,
    mapDispatchToProps
)(({ cards, openDialog }) => (
    <Grid container={true} spacing={24 as any}>
        <KanbanList
            key="to-do"
            title="To Do"
            status="to-do"
            cards={(cards as Immutable.List<Card>).filter(
                (card: Card) => card.get("status") === "to-do"
            )}
        />
        <KanbanList
            key="in-progress"
            title="In Progress"
            status="in-progress"
            cards={(cards as Immutable.List<Card>).filter(
                (card: Card) => card.get("status") === "in-progress"
            )}
        />
        <KanbanList
            key="done"
            title="Done"
            status="done"
            cards={(cards as Immutable.List<Card>).filter(
                (card: Card) => card.get("status") === "done"
            )}
        />
        <FAB
            color="primary"
            style={{
                position: "fixed",
                bottom: "30px",
                right: "30px"
            }}
            onClick={() => (openDialog as any)()}
        >
            <AddIcon />
        </FAB>
    </Grid>
));

export default KanbanBoard;
