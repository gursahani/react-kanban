"use strict";
exports.__esModule = true;
var Immutable = require("immutable");
function createInitialState() {
    var m = new Map([
        ["card1", true],
        ["card2", true],
        ["card3", true]
    ]);
    return Immutable.Map(m);
}
function reduce(state, action) {
    if (state === void 0) { state = createInitialState(); }
    switch (action.type) {
        case "TOGGLE_COLLAPSE":
            var cardId = action.payload;
            return state.set(cardId, !state.get(cardId));
        default:
            return state;
    }
}
exports.reduce = reduce;
