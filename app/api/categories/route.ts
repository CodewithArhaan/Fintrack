import dbConnect from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import { auth } from "@clerk/nextjs/server";
import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  await dbConnect();

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json(
      { error: true, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const searchParams = request.nextUrl.searchParams;

  const DateParam = searchParams.get("Date");

  if (!DateParam) {
    return NextResponse.json({ message: "Date param not found", error: true });
  }

  const startDate = new Date(DateParam);

  if (Number.isNaN(startDate.getTime())) {
    return NextResponse.json(
      { message: "Invalid Date param", error: true },
      { status: 400 },
    );
  }

  const [year, month] = DateParam.split("-");

  let NextYear = Number(year);
  let NextMonth = Number(month) + 1;

  if (NextMonth > 12) {
    NextMonth = 1;
    NextYear += 1;
  }

  const formattedMonth = String(NextMonth).padStart(2, "0");

  const endDate = new Date(`${NextYear}-${formattedMonth}`);

  if (Number.isNaN(endDate.getTime())) {
    return NextResponse.json(
      { message: "Invalid end date computed", error: true },
      { status: 400 },
    );
  }

  let categories;

  try {
    categories = await Transaction.aggregate([
      {
        $match: {
          userId,
          type: "expense",
          date: {
            $gte: startDate,
            $lt: endDate,
          },
        },
      },
      {
        $group: {
          _id: "$category",
          totalspend: { $sum: "$amount" },
        },
      },
      {
        $lookup: {
          from: "budgets",
          let: { category: "$_id", uid: userId },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$userId", "$$uid"] },
                    { $gte: ["$date", startDate] },
                    { $lt: ["$date", endDate] },
                  ],
                },
              },
            },
            { $unwind: "$budgets" },
            {
              $match: {
                $expr: { $eq: ["$budgets.category", "$$category"] },
              },
            },
            {
              $group: {
                _id: null,
                totalLimit: { $sum: "$budgets.limit" },
              },
            },
          ],
          as: "budgetMatches",
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          totalspend: 1,
          limit: {
            $ifNull: [{ $arrayElemAt: ["$budgetMatches.totalLimit", 0] }, 0],
          },
        },
      },
    ]);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { success: true, categories },
    { status: 200 },
  );
}
