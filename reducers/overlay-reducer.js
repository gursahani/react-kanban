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
var OverlayStateRecord = Immutable.Record({
    showDialog: false
});
var OverlayState = /** @class */ (function (_super) {
    __extends(OverlayState, _super);
    function OverlayState() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return OverlayState;
}(OverlayStateRecord));
exports.OverlayState = OverlayState;
function reduce(state, action) {
    if (state === void 0) { state = new OverlayState(); }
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
