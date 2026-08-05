import { ideaSchema } from "./schema.js";

ideaSchema.methods.toggleFavorite = async function (): Promise<void> {
   this.isFavorite = !this.isFavorite; 
  await this.save(); 
};
