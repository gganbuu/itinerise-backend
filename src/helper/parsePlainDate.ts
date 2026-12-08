import { Temporal } from "temporal-polyfill";

// parses "yyy-mm-dd"; returns null for anything that isn't a real date

export function parsePlainDate(value: string): Temporal.PlainDate | null {
    try {
        return Temporal.PlainDate.from(value);
    } catch (error) {
        if (error instanceof RangeError || error instanceof TypeError) return null;
        throw error;
    }
}