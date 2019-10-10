import * as React from "react";
import * as Immutable from "immutable";
import { connect } from "react-redux";
import { useDrag, DragSourceMonitor } from "react-dnd";
import ItemType from "../data/item-types";

import Card from "@material-ui/core/Card";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import IconButton from "@material-ui/core/IconButton";
import EditIcon from "@material-ui/icons/Edit";
import ClearIcon from "@material-ui/icons/Clear";
import ArrowRightIcon from "@material-ui/icons/KeyboardArrowRight";
import ArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import Typography from "@material-ui/core/Typography";

import * as InteractionActions from "../actions/interaction-actions";
import * as DraftActions from "../actions/draft-actions";
import * as OverlayActions from "../actions/overlay-actions";
import { updateCardStatus } from "../actions/card-actions";

import { AppState } from "./app";
import * as Data from "../data/card";

interface KanbanCardProps {
    card: Data.Card;
}

const mapStateToProps = (state: AppState, ownProps: KanbanCardProps) => {
    return {
        card: ownProps.card,
        interaction: state.interaction
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {
        openDraft: (cardObj: Data.ICard) =>
            dispatch(DraftActions.openDraft(cardObj)),
        openDialog: () => dispatch(OverlayActions.openDialog()),
        toggleCollapse: (cardId: string) =>
            dispatch(InteractionActions.toggleCollapse(cardId)),
        updateCardStatus: (cardId: string, status: string) =>
            dispatch(updateCardStatus(cardId, status))
    };
};

const KanbanCard = connect(
    mapStateToProps,
    mapDispatchToProps
)(
    ({
        card,
        interaction,
        openDraft,
        openDialog,
        toggleCollapse,
        updateCardStatus
    }) => {
        const cardId: string = (card as Data.Card).get("id");
        const title: string = (card as Data.Card).get("title");
        const description: string = (card as Data.Card).get("description");
        const status: string = (card as Data.Card).get("status");
        const collapse: boolean = (interaction as Immutable.Map<
            string,
            boolean
        >).get(cardId);

        const [collectedProps, drag] = useDrag({
            item: {
                cardId: cardId,
                type: ItemType.CARD
            },
            end: (item: any, monitor: DragSourceMonitor) => {
                const dropResult: any = monitor.getDropResult();
                (updateCardStatus as any)(item.cardId, dropResult.status);
            },
            collect: (monitor: DragSourceMonitor) => {
                return {
                    isDragging: monitor.isDragging()
                };
            }
        });

        return (
            <Card
                ref={drag}
                style={{
                    marginBottom: "20px",
                    marginRight: "20px",
                    opacity: collectedProps.isDragging ? 0.3 : 1
                }}
            >
                <CardContent>
                    <Typography
                        variant="h6"
                        gutterBottom
                        onClick={() => (toggleCollapse as any)(cardId)}
                    >
                        {collapse ? <ArrowRightIcon /> : <ArrowDownIcon />}
                        {title}
                    </Typography>
                    {collapse ? null : <Typography>{description}</Typography>}
                </CardContent>
                <CardActions>
                    <IconButton
                        style={{ marginLeft: "auto" }}
                        onClick={() => {
                            (openDialog as any)();
                            (openDraft as any)({
                                id: cardId,
                                title: title,
                                description: description,
                                status: status
                            });
                        }}
                    >
                        <EditIcon />
                    </IconButton>
                    <IconButton>
                        <ClearIcon />
                    </IconButton>
                </CardActions>
            </Card>
        );
    }
);

export default KanbanCard;
