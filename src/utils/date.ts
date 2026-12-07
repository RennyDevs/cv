export function getDateYear(date: string): string {
    return date.match(/\d{4}/)?.[0] ?? String(new Date(date).getFullYear());
}
