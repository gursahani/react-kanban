"use strict";
exports.__esModule = true;
var card_1 = require("../data/card");
function createInitialState() {
    var cards = [
        {
            id: "card1",
            title: "React React Book",
            description: "I should finish this book before class",
            status: "in-progress"
        },
        {
            id: "card2",
            title: "Write React Code",
            description: "Do it everyday",
            status: "to-do"
        },
        {
            id: "card3",
            title: "Work on Kanban project",
            description: "Last step to finish the course",
            status: "to-do"
        }
    ];
    return card_1.convertCards(cards);
}
function reduce(state, action) {
    if (state === void 0) { state = createInitialState(); }
    switch (action.type) {
        case "ADD_CARD":
            return state.push(card_1.convertCard(action.payload));
        case "EDIT_CARD":
            var cardObj_1 = action.payload;
            var index = state.findIndex(function (card) { return card.get("id") === cardObj_1.id; });
            return state.set(index, card_1.convertCard(cardObj_1));
        case "UPDATE_CARD_STATUS":
            var cardId_1 = action.payload.cardId;
            var status_1 = action.payload.status;
            var updateIndex = state.findIndex(function (card) { return card.get("id") === cardId_1; });
            var updateCard = state.get(updateIndex);
            return state.set(updateIndex, updateCard.set("status", status_1));
        default:
            return state;
    }
}
exports.reduce = reduce;
