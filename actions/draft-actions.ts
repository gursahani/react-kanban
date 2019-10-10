import { ICard } from "../data/card";

export function openDraft(cardObj: ICard) {
    return {
        type: "OPEN_DRAFT",
        payload: cardObj
    };
}

export function updateDraft(field: string, value: string): any {
    return {
        type: "UPDATE_DRAFT",
        payload: {
            field: field,
            value: value
        }
    };
}

export function clearDraft(): any {
    return {
        type: "CLEAR_DRAFT"
    };
}
