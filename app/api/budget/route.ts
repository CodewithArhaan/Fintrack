import dbConnect from "@/lib/mongodb";
import Budget from "@/models/Budgets";
import { auth, currentUser } from "@clerk/nextjs/server";

import { NextResponse, NextRequest } from "next/server";
export async function POST(request: NextRequest) {
  // storing budget data
  try {
    await dbConnect();

    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: true, message: "Unauthorized" },
        { status: 401 },
      );
    }
    const user = await currentUser();
    const userName = user?.fullName || user?.username || "User";

    interface BudgetItem {
      category: string;
      limit: number;
    }

    interface BudgetRequest {
      budgets: BudgetItem[];
      date: Date;
    }

    const data = (await request.json()) as BudgetRequest;
    

    // checking if the budget for the particular month is already stored if yes we are going to update it with new data user brings of else we will create the budget
    const month = new Date(data.date);
    const existingBudgetsArray = await Budget.aggregate([
      { $match: { date: month, userId: userId } },
      { $project: { _id: 0, __v: 0 ,"budgets._id":0} },
     
    ]);

    const existingBudgets=existingBudgetsArray.length>0? existingBudgetsArray[0]: null
  

   
    if (existingBudgets) {
     const storedBudgets=await Budget.findOneAndUpdate(
      {date:month, userId: userId},
      {budgets:data.budgets,date:data.date}

     )
     return NextResponse.json({
      sucess: true,
      message: "data received",
      Budgets:storedBudgets,
    });


    }

    const Budgets = await Budget.create({
      ...data,
      userId,
      userName,
    });

    return NextResponse.json({
      sucess: true,
      message: "data received",
      Budgets,
    });
  } catch (err) {
    return NextResponse.json({ err });
  }
}

export async function GET(request: NextRequest) {
  // sending budget data to display on form
  try {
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
    console.log(DateParam);

    if (!DateParam) {
      return NextResponse.json({ error: true, message: "Date not found" });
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
    console.log(startDate);
    console.log(endDate);

    const Budgets = await Budget.aggregate([
      {
        $match: {
          userId: userId,
          date: { $gte: startDate, $lt: endDate },
        },
      },

      {
        $project: {
          _id: 0,

          __v: 0,
          "budgets._id": 0,
        },
      },
    ]);

    const FormattedBudgets = Budgets.length > 0 ? Budgets[0] : null;

    return NextResponse.json({
      sucess: true,
      message: "data sent",
      Budgets: FormattedBudgets,
    });
  } catch (err: unknown) {
    if (err instanceof Error) {
      return NextResponse.json(
        {
          error: true,
          message: err.message,
          Budgets: null,
        },
        { status: 500 },
      );
    } else {
      return NextResponse.json({ error: `Unexpected error ${err}` });
    }
  }
}
