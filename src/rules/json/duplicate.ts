import z from "zod";
import { repo } from "../../repo.js";
import { JSONRule } from "./jsonRule.js";

const schema = z.object({
    ModuleID: z.string().nullable(),
    Symbol: z.string().optional(),
});

export class Duplicate extends JSONRule {
    constructor() {
        super("Duplicate");
    }

    protected lintJson(data: any) {
        if (!repo.modules) return;

        const result = schema.safeParse(data);
        if (!result.success) return;

        const { ModuleID, Symbol } = result.data;

        if (ModuleID) {
            const dupe = repo.modules.find(mod => mod.ModuleID === ModuleID);
            if (dupe) {
                this.report(`There is already a module with the ID "${ModuleID}" (${dupe.Name}).`);
            }
        }

        if (Symbol) {
            const dupe = repo.modules.find(mod => mod.Symbol === Symbol);
            if (dupe) {
                this.report(`There is already a module with the symbol "${Symbol}" (${dupe.Name}).`);
            }
        }
    }
}