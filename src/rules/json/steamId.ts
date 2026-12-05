import z from "zod";
import { JSONRule } from "./jsonRule.js";

const schema = z.object({
    SteamID: z.string().nullable(),
    ObsoleteSteamIDs: z.array(z.string()).optional(),
});

export class SteamID extends JSONRule {
    constructor() {
        super("SteamID");
    }

    public lintJson(data: any) {
        const result = schema.safeParse(data);
        if (!result.success) return;

        const { SteamID, ObsoleteSteamIDs } = result.data;

        const ids = [SteamID, ...ObsoleteSteamIDs ?? []].filter(id => id !== null);

        for (const id of ids) {
            if (!id || /[^0-9]/.test(id)) {
                this.report(`"${id}" is not a valid Steam ID.`);
            }
        }
    }
}