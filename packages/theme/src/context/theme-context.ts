import { createContext } from "react";
import type { ThemeContextValue } from "src/types";


export const ThemeContext = createContext<ThemeContextValue | null>(null);