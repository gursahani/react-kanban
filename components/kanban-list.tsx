import * as React from "react";
import * as Immutable from "immutable";
import { useDrop, DropTargetMonitor } from "react-dnd";
import ItemType from "../data/item-types";

import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import { Card } from "../data/card";

import KanbanCard from "./kanban-card";

interface KanbanListProps {
    title: string;
    status: string;
    cards: Immutable.List<Card>;
    
}

const KanbanList: React.FC<KanbanListProps> = ({ title, status, cards }) => {
    const [collectedProps, drop] = useDrop({
        accept: ItemType.CARD,
        drop: (item: any) => {
            return {
                status: status
            };
        },
        collect: (monitor: DropTargetMonitor) => {
            return {
                canDrop: monitor.canDrop(),
                isOver: monitor.isOver()
            };
        }
    });

    let gridStyle: any = {};
    if (collectedProps.canDrop) {
        if (collectedProps.isOver) {
            gridStyle = {
                backgroundColor: "green"
            };
        } else {
            gridStyle = {
                borderStyle: "dashed",
                borderWidth: "1px",
                borderColor: "red"
            };
        }
    }

    return (
        <Grid item={true} md={4} ref={drop} style={gridStyle}>
            <Typography variant="h5" gutterBottom>
                {title}
            </Typography>
            {(cards as Immutable.List<Card>)
                .map((card: Card) => {
                    return <KanbanCard key={card.get('id')} card={card} />;
                })
                .toArray()}
        </Grid>
    );
};

export default KanbanList;
