import { db } from "@/app/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    return new Response(JSON.stringify(rows), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, email } = await request.json();
    const [result] = await db.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);
    return new Response(JSON.stringify({ id: result.insertId, name, email }), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}
