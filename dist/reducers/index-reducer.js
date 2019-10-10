"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const redux_1 = require("redux");
const CardReducer = require("./card-reducer");
const InteractionReducer = require("./interaction-reducer");
const OverlayReducer = require("./overlay-reducer");
const DraftReducer = require("./draft-reducer");
const IndexReducer = redux_1.combineReducers({
    cards: CardReducer.reduce,
    interaction: InteractionReducer.reduce,
    overlayState: OverlayReducer.reduce,
    draft: DraftReducer.reduce
});
exports.default = IndexReducer;
//# sourceMappingURL=index-reducer.js.map