import { z } from "zod";

export const boolean = () => z.boolean();

export const optionalBoolean = () => z.boolean().optional();

export const nullableBoolean = () => z.boolean().nullable();    