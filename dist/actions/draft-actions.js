"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function openDraft(cardObj) {
    return {
        type: "OPEN_DRAFT",
        payload: cardObj
    };
}
exports.openDraft = openDraft;
function updateDraft(field, value) {
    return {
        type: "UPDATE_DRAFT",
        payload: {
            field: field,
            value: value
        }
    };
}
exports.updateDraft = updateDraft;
function clearDraft() {
    return {
        type: "CLEAR_DRAFT"
    };
}
exports.clearDraft = clearDraft;
//# sourceMappingURL=draft-actions.js.map