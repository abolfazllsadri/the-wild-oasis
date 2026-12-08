// Env values are always strings; without Number(), `from + PAGE_SIZE` concatenates
export const PAGE_SIZE = Number(import.meta.env.VITE_PAGE_SIZE) || 10;
