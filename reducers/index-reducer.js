"use strict";
exports.__esModule = true;
var redux_1 = require("redux");
var CardReducer = require("./card-reducer");
var InteractionReducer = require("./interaction-reducer");
var OverlayReducer = require("./overlay-reducer");
var DraftReducer = require("./draft-reducer");
var IndexReducer = redux_1.combineReducers({
    cards: CardReducer.reduce,
    interaction: InteractionReducer.reduce,
    overlayState: OverlayReducer.reduce,
    draft: DraftReducer.reduce
});
exports["default"] = IndexReducer;
