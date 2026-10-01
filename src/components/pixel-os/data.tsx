import raw from "./portfolio.json";
import type { Portfolio } from "./types";

// All rendered content comes from data/portfolio.json
export const portfolio = raw as unknown as Portfolio;
