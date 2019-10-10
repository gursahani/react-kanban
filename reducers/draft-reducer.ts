import * as Immutable from "immutable";

import { ICard } from "../data/card";

const DraftRecord = Immutable.Record({
    id: undefined,
    title: undefined,
    description: undefined,
    status: "to-do"
});

export class Draft extends DraftRecord {}

function initializeState(): Draft {
    return new Draft();
}

export function reduce(state: Draft = initializeState(), action: any): Draft {
    switch (action.type) {
        case "OPEN_DRAFT":
            const cardObj: ICard = action.payload;
            return state
                .set("id", cardObj.id)
                .set("title", cardObj.title)
                .set("description", cardObj.description)
                .set("status", cardObj.status);
        case "UPDATE_DRAFT":
            return state.set(action.payload.field, action.payload.value);
        case "CLEAR_DRAFT":
            return initializeState();
        default:
            return state;
    }
}
