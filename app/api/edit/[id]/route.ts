import authOptions from "@/lib/auth";
import { cloudinaryUploads } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function PATCH(
  req: NextResponse,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user.email || !session.user.id) {
      return NextResponse.json(
        { message: "user does not have session" },
        { status: 400 },
      );
    }

    const formData = await req.formData();
    const name = formData.get("name") as string;
    const file = formData.get("image") as File;

    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    let imageUrl;

    if (file) {
      imageUrl = await cloudinaryUploads(file);
    }

    const updatedUser = await prisma.user.update({
      where: {
        id,
      },
      data: {
        name,
        image: imageUrl,
      },
    });

    return NextResponse.json(
      {
        message: "Updated Successfully",
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
