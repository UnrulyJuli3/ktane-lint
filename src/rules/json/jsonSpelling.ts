import z from "zod";
import { checkSpelling } from "../../spelling.js";
import { JSONRule } from "./jsonRule.js";

const schema = z.object({
    Description: z.string().optional(),
});

export class JSONSpelling extends JSONRule {
    constructor() {
        super("JSONSpelling");
    }

    protected lintJson(data: any) {
        const result = schema.safeParse(data);
        if (!result.success || !result.data.Description) return;

        checkSpelling(result.data.Description, text => this.report(text));
    }
}