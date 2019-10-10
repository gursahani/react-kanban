"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Immutable = require("immutable");
const OverlayStateRecord = Immutable.Record({
    showDialog: false
});
class OverlayState extends OverlayStateRecord {
}
exports.OverlayState = OverlayState;
function reduce(state = new OverlayState(), action) {
    switch (action.type) {
        case "OPEN_DIALOG":
            return state.set("showDialog", true);
        case "CLOSE_DIALOG":
            return state.set("showDialog", false);
        default:
            return state;
    }
}
exports.reduce = reduce;
//# sourceMappingURL=overlay-reducer.js.map