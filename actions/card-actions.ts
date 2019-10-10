import { ICard } from "../data/card";

export function addCard(cardObj: ICard): any {
    return {
        type: "ADD_CARD",
        payload: cardObj
    };
}

export function editCard(cardObj: ICard): any {
    return {
        type: "EDIT_CARD",
        payload: cardObj
    };
}

export function updateCardStatus(cardId: string, status: string): any {
    return {
        type: "UPDATE_CARD_STATUS",
        payload: {
            cardId: cardId,
            status: status
        }
    };
}
