export function toggleCollapse(cardId: string): any {
    return {
        type: "TOGGLE_COLLAPSE",
        payload: cardId
    };
}
