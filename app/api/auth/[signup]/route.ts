import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";
import { UserModel } from "..user-model";
import mongoose from "mongoose";

export const POST = async (req:NextRequest)={
  await mongoose.connect(process.env.DATABASE_URL || "");
}