"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Immutable = require("immutable");
const uuidv4 = require("uuid/v4");
const CardRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: undefined
});
class Card extends CardRecord {
}
exports.Card = Card;
function convertCard(iCard) {
    if (!iCard.id) {
        iCard.id = uuidv4();
    }
    return new Card(iCard);
}
exports.convertCard = convertCard;
function convertCards(iCards) {
    const cards = iCards.map((iCard) => convertCard(iCard));
    return Immutable.List(cards);
}
exports.convertCards = convertCards;
//# sourceMappingURL=card.js.map