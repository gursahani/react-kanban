"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const card_1 = require("../data/card");
function createInitialState() {
    const cards = [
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
function reduce(state = createInitialState(), action) {
    switch (action.type) {
        case "ADD_CARD":
            return state.push(card_1.convertCard(action.payload));
        case "EDIT_CARD":
            const cardObj = action.payload;
            const index = state.findIndex((card) => card.get("id") === cardObj.id);
            return state.set(index, card_1.convertCard(cardObj));
        case "UPDATE_CARD_STATUS":
            const cardId = action.payload.cardId;
            const status = action.payload.status;
            const updateIndex = state.findIndex((card) => card.get("id") === cardId);
            const updateCard = state.get(updateIndex);
            return state.set(updateIndex, updateCard.set("status", status));
        default:
            return state;
    }
}
exports.reduce = reduce;
//# sourceMappingURL=card-reducer.js.map