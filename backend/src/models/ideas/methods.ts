import { ideaSchema } from "./schema.js";

ideaSchema.methods.toggleFavorite = async function (): Promise<void> {
   this.isFavorite = !this.isFavorite; 
  await this.save(); 
};

ideaSchema.statics.deleteSelected = async function(ideaIds: string[]):Promise<any>{
  return await this.deleteMany({_id:{$in: ideaIds}}) 
}