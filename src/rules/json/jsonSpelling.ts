import z from "zod";
import { checkSpelling } from "../../spelling.js";
import { JSONRule } from "./jsonRule.js";

const schema = z.object({
    Description: z.string().optional(),
    Descriptions: z.array(z.object({
        Description: z.string(),
        Language: z.string(),
    })).optional(),
});

export class JSONSpelling extends JSONRule {
    constructor() {
        super("JSONSpelling");
    }

    protected lintJson(data: any) {
        const result = schema.safeParse(data);
        if (!result.success) return;

        const { Description, Descriptions } = result.data;

        if (Description) {
            checkSpelling(Description, text => this.report(text));
        }

        if (Descriptions) {
            for (const item of Descriptions) {
                if (item.Language === "English") {
                    checkSpelling(item.Description, text => this.report(text));
                }
            }
        }
    }
}