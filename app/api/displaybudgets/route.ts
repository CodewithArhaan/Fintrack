import dbConnect from "@/lib/mongodb";
import Budget from "@/models/Budgets";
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

  const [year, month] = DateParam.split("-");

  let NextYear = Number(year);
  let NextMonth = Number(month) + 1;

  if (NextMonth > 12) {
    NextMonth = 1;
    NextYear += 1;
  }

  const formattedMonth = String(NextMonth).padStart(2, "0");

  const endDate = new Date(`${NextYear}-${formattedMonth}`);

// displaying budgets with the total amount spend on them using lookup

  const budgetcategory = await Budget.aggregate([
    {
      $match: {
        userId,
        date: { $gte: startDate, $lt: endDate },
      },
    },

    {
      $unwind: "$budgets",
    },

    {
      $lookup: {
        from: "transactions",
        let: {
          budgetCategory: "$budgets.category",
          start: startDate,
          end: endDate,
          uid: userId,
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$userId", "$$uid"] },
                  { $eq: ["$category", "$$budgetCategory"] },
                  { $gte: ["$date", "$$start"] },
                  { $lt: ["$date", "$$end"] },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: "$amount" },
            },
          },
        ],
        as: "transactionMatches",
      },
    },

    {
      $project: {
        _id: 0,

        category: "$budgets.category",
        limit: "$budgets.limit",

        totalspend: {
          $ifNull: [{ $arrayElemAt: ["$transactionMatches.total", 0] }, 0],
        },
      },
    },
  ]);

  /*
  Calculating grand total:
  1. Total Budget
  2. Used Budget
  */

  const TotalBudget= budgetcategory.reduce((sum,item)=> sum+item.limit,0)
  const UsedBudget= budgetcategory.reduce((sum,item)=> sum+item.totalspend,0)

  

  return NextResponse.json(
    { success: true, data: budgetcategory,TotalBudget,UsedBudget },
    { status: 200 },
  );
}
