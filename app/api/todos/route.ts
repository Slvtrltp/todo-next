import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { client } from "@/libs/pg-client";

export const GET = async () => {
  const todos = await client.query("select * from todos");
  return NextResponse.json(todos.rows);
};

export const POST = async (req: NextRequest) => {
  const body = await req.json();
  const name = body.name;
  const newTodo = {
    id: nanoid(),
    name,
    checked: false,
  };
  await client.query("insert into todos (id, name) values ($1,$2)", [
    newTodo.id,
    newTodo.name,
  ]);
  return NextResponse.json(newTodo);
};
