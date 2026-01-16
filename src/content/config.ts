import { defineCollection, z} from "astro:content";
import { file } from "astro/loaders";

const animals = defineCollection({
    loader: file("src/data/animals.json"),
    schema: z.object({
        id: z.string(),
        name: z.string(),
        summary: z.string(),
        category: z.string(),
        habitat: z.array(z.string()),
        dateLabel: z.string()
    })
})


export const collections = { animals }