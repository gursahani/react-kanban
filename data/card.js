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
var uuidv4 = require("uuid/v4");
var CardRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: undefined
});
var Card = /** @class */ (function (_super) {
    __extends(Card, _super);
    function Card() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return Card;
}(CardRecord));
exports.Card = Card;
function convertCard(iCard) {
    if (!iCard.id) {
        iCard.id = uuidv4();
    }
    return new Card(iCard);
}
exports.convertCard = convertCard;
function convertCards(iCards) {
    var cards = iCards.map(function (iCard) { return convertCard(iCard); });
    return Immutable.List(cards);
}
exports.convertCards = convertCards;
