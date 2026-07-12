import authOptions from "@/lib/auth";
import scrapeProduct from "@/lib/firecrawl";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        { message: "URL not provided" },
        { status: 400 },
      );
    }

    // Check if the user is already tracking this product
    const existingProduct = await prisma.product.findFirst({
      where: {
        url,
        userId: session.user.id, // Prefer userId if your schema has it
      },
    });

    if (existingProduct) {
      return NextResponse.json(
        { message: "You are already tracking this product." },
        { status: 409 },
      );
    }

    // Scrape the product
    const scrapedProduct = await scrapeProduct(url);

    if (!scrapedProduct?.json) {
      return NextResponse.json(
        { message: "Unable to scrape product." },
        { status: 404 },
      );
    }

    const {
      title,
      image,
      currentPrice,
      originalPrice,
      currency,
      availability,
      brand,
    } = scrapedProduct.json;

    // Validate required fields
    if (!title || !image || currentPrice == null) {
      return NextResponse.json(
        { message: "Incomplete product data received." },
        { status: 422 },
      );
    }

    const savedProduct = await prisma.product.create({
      data: {
        url,
        title,
        image,
        currentPrice,
        userId: session.user.id,
      },
    });

    return NextResponse.json(
      {
        message: "Product added successfully",
        data: savedProduct,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const products = await prisma.product.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
   
    return NextResponse.json(
      {
        message: "Server error",
      },
      { status: 500 },
    );
  }
}
