import * as Immutable from "immutable";

const OverlayStateRecord = Immutable.Record({
    showDialog: false
});

export class OverlayState extends OverlayStateRecord {}

export function reduce(
    state: OverlayState = new OverlayState(),
    action: any
): OverlayState {
    switch (action.type) {
        case "OPEN_DIALOG":
            return state.set("showDialog", true);
        case "CLOSE_DIALOG":
            return state.set("showDialog", false);
        default:
            return state;
    }
}
