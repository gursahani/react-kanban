import * as Immutable from "immutable";

import { ICard, Card, convertCards, convertCard } from "../data/card";

function createInitialState(): Immutable.List<Card> {
    const cards: Array<ICard> = [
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
    return convertCards(cards);
}

export function reduce(
    state: Immutable.List<Card> = createInitialState(),
    action: any
): Immutable.List<Card> {
    switch (action.type) {
        case "ADD_CARD":
            return state.push(convertCard(action.payload));
        case "EDIT_CARD":
            const cardObj: ICard = action.payload;
            const index: number = state.findIndex(
                (card: Card) => card.get("id") === cardObj.id
            );
            return state.set(index, convertCard(cardObj));
        case "UPDATE_CARD_STATUS":
            const cardId: string = action.payload.cardId;
            const status: string = action.payload.status;
            const updateIndex: number = state.findIndex(
                (card: Card) => card.get("id") === cardId
            );
            const updateCard: Card = state.get(updateIndex);
            return state.set(updateIndex, updateCard.set("status", status));
        default:
            return state;
    }
}
