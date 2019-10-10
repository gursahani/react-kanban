"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
exports.__esModule = true;
var Immutable = require("immutable");
var DraftRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: "to-do"
});
var Draft = /** @class */ (function (_super) {
    __extends(Draft, _super);
    function Draft() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Draft;
}(DraftRecord));
exports.Draft = Draft;
function initializeState() {
    return new Draft();
}
function reduce(state, action) {
    if (state === void 0) { state = initializeState(); }
    switch (action.type) {
        case "OPEN_DRAFT":
            var cardObj = action.payload;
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
