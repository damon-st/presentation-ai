export const dynamic = "force-dynamic";
import { client } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody);
    console.log(body);

    const { buyerUserId } = body.meta.custom_data;
    if (!buyerUserId) {
      throw new Error("Invalid buyerUserId or doestnot exits");
    }
    const hmac = crypto.createHmac(
      "sha256",
      process.env.LEMONSQUEEZY_WEBHOOK_SECRET!
    );
    const digest = Buffer.from(hmac.update(rawBody).digest("hex"), "utf8");

    const signature = Buffer.from(req.headers.get("X-Signature") || "", "utf8");

    console.log(`digest:`, digest);
    console.log(`signature:`, signature);

    if (!crypto.timingSafeEqual(digest, signature)) {
      throw new Error("Invalid signature");
    }
    const statusPaid = body?.data?.attributes?.status ?? "";
    const isSubscription = statusPaid === "paid" || statusPaid === "active";

    const buyer = await client.user.update({
      where: {
        id: buyerUserId,
      },
      data: {
        subscription: isSubscription,
      },
    });
    if (!buyer) {
      throw new Error("Cannot update the subscription");
    }
    return NextResponse.json(
      { status: "success", data: buyer },
      { status: 200 }
    );
  } catch (error) {
    console.log("[ERROR_API_WEBHOOK_SUBSCRIPTION_POST]", error);
    return NextResponse.json({ status: "success" }, { status: 200 });
  }
}
