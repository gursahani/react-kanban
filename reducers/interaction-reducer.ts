import * as Immutable from "immutable";

function createInitialState(): Immutable.Map<string, boolean> {
    const m: Map<string, boolean> = new Map([
        ["card1", true],
        ["card2", true],
        ["card3", true]
    ]);

    return Immutable.Map<string, boolean>(m);
}

export function reduce(
    state: Immutable.Map<string, boolean> = createInitialState(),
    action: any
): Immutable.Map<string, boolean> {
    switch (action.type) {
        case "TOGGLE_COLLAPSE":
            const cardId: string = action.payload;
            return state.set(cardId, !state.get(cardId));
        default:
            return state;
    }
}
