"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Immutable = require("immutable");
function createInitialState() {
    const m = new Map([
        ["card1", true],
        ["card2", true],
        ["card3", true]
    ]);
    return Immutable.Map(m);
}
function reduce(state = createInitialState(), action) {
    switch (action.type) {
        case "TOGGLE_COLLAPSE":
            const cardId = action.payload;
            return state.set(cardId, !state.get(cardId));
        default:
            return state;
    }
}
exports.reduce = reduce;
//# sourceMappingURL=interaction-reducer.js.map