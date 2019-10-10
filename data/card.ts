import * as Immutable from "immutable";
import * as uuidv4 from "uuid/v4";

export interface ICard {
    id: any;
    title: string;
    description: string;
    status: string;

}

const CardRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: undefined
});

export class Card extends CardRecord {}

export function convertCard(iCard: ICard): Card {
    if (!iCard.id) {
        iCard.id = uuidv4();
    }
    return new Card(iCard);
}

export function convertCards(iCards: Array<ICard>): Immutable.List<Card> {
    const cards: Array<Card> = iCards.map((iCard: ICard) => convertCard(iCard));
    return Immutable.List<Card>(cards);
}
