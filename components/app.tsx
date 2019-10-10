import * as React from "react";
import * as Immutable from "immutable";
import { DndProvider } from "react-dnd";
import HTML5Backend from "react-dnd-html5-backend";

import Container from "@material-ui/core/Container";
import Typography from "@material-ui/core/Typography";

import { Card } from "../data/card";
import * as OverlayReducer from "../reducers/overlay-reducer";
import * as DraftReducer from "../reducers/draft-reducer";
import KanbanBoard from "./kanban-board";
import KanbanDialog from "./kanban-dialog";

export interface AppState {
    cards: Immutable.List<Card>;
    interaction: Immutable.Map<string, boolean>;
    overlayState: OverlayReducer.OverlayState;
    draft: DraftReducer.Draft;
}

const App: React.FC<{}> = ({}) => (
    <DndProvider backend={HTML5Backend}>
        <Container>
            <Typography variant="h3" gutterBottom color="primary">
                Kanban Board
            </Typography>
            <KanbanBoard />
            <KanbanDialog />
        </Container>
    </DndProvider>
);

export default App;
