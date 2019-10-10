"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addCard(cardObj) {
    return {
        type: "ADD_CARD",
        payload: cardObj
    };
}
exports.addCard = addCard;
function editCard(cardObj) {
    return {
        type: "EDIT_CARD",
        payload: cardObj
    };
}
exports.editCard = editCard;
function updateCardStatus(cardId, status) {
    return {
        type: "UPDATE_CARD_STATUS",
        payload: {
            cardId: cardId,
            status: status
        }
    };
}
exports.updateCardStatus = updateCardStatus;
//# sourceMappingURL=card-actions.js.map