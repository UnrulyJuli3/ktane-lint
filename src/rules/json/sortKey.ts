import z from "zod";
import { JSONRule } from "./jsonRule.js";

const nameSchema = z.object({
    Name: z.string(),
});

const sortKeySchema = z.object({
    SortKey: z.string(),
});

export class SortKey extends JSONRule {
    constructor() {
        super("SortKey");
    }

    protected lintJson(data: any) {
        const nameResult = nameSchema.safeParse(data);
        const defaultSortKeyMessage = nameResult.success ? ` Try "${nameResult.data.Name.replace(/^The |[^-a-zA-Z0-9 ]/gi, "").toUpperCase()}".` : "";

        const sortKeyResult = sortKeySchema.safeParse(data);
        if (!sortKeyResult.success) {
            this.report(`Missing sort key.${defaultSortKeyMessage}`);
            return;
        }

        if (/[^-A-Z0-9 ]/.test(sortKeyResult.data.SortKey)) {
            this.report(`Sort key is incorrect. Retain spaces and hyphens, but remove initial “The” and change accented letters to base letters.${defaultSortKeyMessage}`);
        }
    }
}