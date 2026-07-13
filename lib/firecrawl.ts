import { Firecrawl } from "firecrawl";
import { z } from "zod";

export const productSchema = z.object({
  title: z.string(),
  currentPrice: z.number(),
  originalPrice: z.number().nullable(),
  image: z.string().url(),
  currency: z.string(),
  availability: z.string(),
  rating: z.number().nullable(),
  reviewCount: z.number().nullable(),
  brand: z.string(),
  sourceUrl: z.string(),
});

export async function scrapeProduct(url: string) {
  try {
    const app = new Firecrawl({
      apiKey: process.env.FIRECRAWL_API_KEY,
    });

    const result = await app.scrape(url, {
      formats: [
        {
          type: "json",
          schema: productSchema,
        },
      ],
    });

    return result;
  } catch (error) {
    console.error("Firecrawl Error:", error);
    return null;
  }
}

export default scrapeProduct;
