import { NextRequest, NextResponse } from "next/server";
import { TodoModel } from "../todo-model";
import mongoose from "mongoose";

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  await mongoose.connect(process.env.DATABASE_URL || "");
  const todo = await TodoModel.findOne({ _id: id });
  if (!todo) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo);
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  await mongoose.connect(process.env.DATABASE_URL || "");
  const { id } = await params;
  const deletingItem = await TodoModel.findById(id);

  if (!deletingItem) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  await TodoModel.deleteOne({ _id: id });
  return NextResponse.json(deletingItem);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const body = await req.json();
  const name = body.name;
  const checked = body.checked;
  if (!name || checked !== undefined) {
    return NextResponse.json(
      { message: "Body must have atleast name or checked" },
      { status: 404 },
    );
  }
  await mongoose.connect(process.env.DATABASE_URL || "");
  const updatingItem = await TodoModel.findById({ _id: id });

  await TodoModel.updateOne(
    { _id: id },
    {
      ...(name !== undefined && { name }),
      ...(checked !== undefined && { checked }),
    },
  );
  if (!updatingItem) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Updated successfully" });
};
