"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Immutable = require("immutable");
const DraftRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: "to-do"
});
class Draft extends DraftRecord {
}
exports.Draft = Draft;
function initializeState() {
    return new Draft();
}
function reduce(state = initializeState(), action) {
    switch (action.type) {
        case "OPEN_DRAFT":
            const cardObj = action.payload;
            return state
                .set("id", cardObj.id)
                .set("title", cardObj.title)
                .set("description", cardObj.description)
                .set("status", cardObj.status);
        case "UPDATE_DRAFT":
            return state.set(action.payload.field, action.payload.value);
        case "CLEAR_DRAFT":
            return initializeState();
        default:
            return state;
    }
}
exports.reduce = reduce;
//# sourceMappingURL=draft-reducer.js.map