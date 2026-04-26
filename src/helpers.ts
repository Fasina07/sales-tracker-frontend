import dayjs from "dayjs";

export const normalize = (val: string | number | null) => {
    return String(val ?? "").trim().toLowerCase();
};

export const includesCI = (haystack: unknown, needle?: string) => {
    const n = normalize(needle);
    if (n === undefined) return true;
    return normalize(haystack).includes(n);
}

export const toStartOfDayMs = (date: dayjs.Dayjs) => {
    return date.startOf("day").valueOf();
}

export const toEndOfDayMs = (date: dayjs.Dayjs) => {
    return date.endOf("day").valueOf();
}