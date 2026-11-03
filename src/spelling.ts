import { dictionary } from "./dictionary.js";

export const checkSpelling = (text: string, report: (text: string) => void) => {
    const words = text.split(/[^\w'\u2018\u2019]+/g);
    for (const word of words) {
        if (!word) continue;
        if (word.toUpperCase() === word) continue;

        const correction = dictionary[word.toLowerCase()];
        if (!correction) continue;

        report(`"${word}" might be spelled "${correction}".`);
    }
};