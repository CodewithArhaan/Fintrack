import dbConnect from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Transaction from "@/models/Transaction";
import { TransactionRequestBody } from "@/interfaces/interfaces";
import { auth, currentUser } from "@clerk/nextjs/server";

export async function POST(request: Request) {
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

  const data = (await request.json()) as TransactionRequestBody;
  console.log(data);

  if (
    !data.account ||
    !data.amount ||
    !data.category ||
    !data.date ||
    !data.type ||
    !data.note
  ) {
    return NextResponse.json(
      { error: true, message: "Missing required fields" },
      { status: 400 },
    );
  }

  await Transaction.create({
    userId,
    userName,
    type: data.type,
    amount: data.amount,
    category: data.category,
    account: data.account,
    note: data.note,
    date: new Date(data.date),
  });
  return NextResponse.json(
    { sucess: true, message: "Data received" },
    { status: 201 },
  );
}

export async function GET(request: Request) {
  await dbConnect();

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json(
      { error: true, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const { searchParams } = new URL(request.url);

  const DateParam = searchParams.get("Date");
  if (!DateParam) {
    return NextResponse.json(
      { message: "Date param does not exist" },
      { status: 400 },
    );
  }
  // Getting start Date
  const startDate = new Date(DateParam);

  // calculating end date

  const [year, month] = DateParam.split("-");

  let NextYear = Number(year);
  let NextMonth = Number(month) + 1;

  // handling edge case

  if (NextMonth > 12) {
    NextMonth = 1;
    NextYear += 1;
  }
  // adding 0 before the month number for consistency
  const formattedNextMonth = String(NextMonth).padStart(2, "0");

  const endDate = new Date(`${NextYear}-${formattedNextMonth}`);

  const transactions = await Transaction.find(
    {
      userId,
      date: {
        $gte: startDate,
        $lt: endDate,
      },
    },
    {
      _id: 0,
      __v: 0,
      createdAt: 0,
      updatedAt: 0,
    },
  );

  const totalExpense = await Transaction.aggregate([
    {
      $match: {
        userId,
        type:"expense",
        date: {
          $gte: startDate,
          $lt: endDate,
        },
      },
    },
    { $group: { _id: null, total: { $sum: "$amount" }, Type:{ $first: "$type"} } },
  ]);
  const Expensetotal: number = totalExpense.length > 0 ? totalExpense[0].total : 0;
  
  const totalIncome = await Transaction.aggregate([
    {
      $match: {
        userId,
        type:"income",
        date: {
          $gte: startDate,
          $lt: endDate,
        },
      },
    },
    { $group: { _id: null, total: { $sum: "$amount" }, Type:{ $first: "$type"} } },
  ]);
  const Incometotal: number = totalIncome.length > 0 ? totalIncome[0].total : 0;
  
  

  return NextResponse.json(
    { message: "date received", data: transactions,Expensetotal,Incometotal},
    { status: 200 },
  );
}
