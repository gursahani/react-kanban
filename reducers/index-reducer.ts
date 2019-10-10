import { combineReducers } from "redux";

import * as CardReducer from "./card-reducer";
import * as InteractionReducer from "./interaction-reducer";
import * as OverlayReducer from "./overlay-reducer";
import * as DraftReducer from "./draft-reducer";

const IndexReducer = combineReducers({
    cards: CardReducer.reduce,
    interaction: InteractionReducer.reduce,
    overlayState: OverlayReducer.reduce,
    draft: DraftReducer.reduce
});

export default IndexReducer;
