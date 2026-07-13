import scrapeProduct from "@/lib/firecrawl";
import { prisma } from "@/lib/prisma";
import sendEmail from "@/lib/sendEmail";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("Authorization");

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    console.log("Running cron...");

    const products = await prisma.product.findMany({
      include: {
        user: true,
      },
    });

    if (products.length === 0) {
      return NextResponse.json({
        message: "No products found",
      });
    }

    for (const product of products) {
      try {
        const latestPrice = await scrapeProduct(product.url);

        if (!latestPrice || !latestPrice.json) {
          continue;
        }

        if (latestPrice.json.currentPrice !== product.currentPrice) {
          await prisma.$transaction([
            prisma.priceHistory.create({
              data: {
                productId: product.id,
                price: latestPrice.json.currentPrice,
              },
            }),
            prisma.product.update({
              where: {
                id: product.id,
              },
              data: {
                currentPrice: latestPrice.json.currentPrice,
                title: latestPrice.json.title,
                image: latestPrice.json.image,
              },
            }),
          ]);

          if (latestPrice.json.currentPrice < product.currentPrice) {
            console.log("Price Dropped");

            if (product.user) {
              const mailOptions = {
                to: product?.user.email,
                subject: "Price Dropped",
                text: `
🎉 Good news!

${product.title} has dropped in price.

Old Price: ₹${product.currentPrice}
New Price: ₹${latestPrice.json.currentPrice}

Product Link:
${product.url}
`,
              };

              await sendEmail(mailOptions);
              console.log(`Email sent to ${product.user.email}`);
            }
          }
        }
      } catch (error) {
        console.error(`Failed to scrape ${product.url}`, error);
        continue;
      }
    }
    return NextResponse.json({
      message: "Cron completed successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
