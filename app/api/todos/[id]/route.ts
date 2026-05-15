import { NextRequest, NextResponse } from "next/server";

import mongoose from "mongoose";
import { client } from "@/libs/pg-client";

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;

  const todo = await client.query("SELECT * FROM todos WHERE id = $1", [id]);
  if (todo.rows.length === 0) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo.rows[0]);
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const deletingItem = await client.query("SELECT * FROM todos WHERE id = $1", [
    id,
  ]);

  if (deletingItem.rows.length === 0) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  await client.query("delete from todos where id=$1", [id]);
  return NextResponse.json(deletingItem.rows[0]);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const body = await req.json();
  const name = body.name;
  const checked = body.checked;
  const results = await client.query(
    "select * from todos where id=$1, name=$2, checked=$3",
    [id, name, checked],
  );
  if (!name || checked !== undefined) {
    return NextResponse.json(
      { message: "Body must have atleast name or checked" },
      { status: 404 },
    );
  }

  const updatingItem = await client.query("SELECT * FROM todos WHERE id = $1", [
    id,
  ]);

  await client.query(
    "update todos set id=$1, name=$2, checked=false",
    [id, name, checked],
    // { _id: id },
    // {
    //   ...(name !== undefined && { name }),
    //   ...(checked !== undefined && { checked }),
    // },
  );
  if (!updatingItem) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Updated successfully" });
};
