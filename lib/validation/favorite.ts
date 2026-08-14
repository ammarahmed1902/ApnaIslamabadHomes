import { z } from "zod";
import { idSchema } from "./common";

export const favoriteSchema = z.object({ propertyId: idSchema }).strict();

export type FavoriteInput = z.infer<typeof favoriteSchema>;
