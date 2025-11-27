// import { db } from "@/app/lib/db";

// export async function PUT(request, { params }) {
//   try {
//     const { name, email } = await request.json();
//     const { id } = params;

//     await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
//     return new Response(JSON.stringify({ id, name, email }), { status: 200 });
//   } catch (err) {
//     return new Response(JSON.stringify({ message: err.message }), { status: 500 });
//   }
// }

// export async function DELETE(request, { params }) {
//   try {
//     const { id } = params;
//     await db.query("DELETE FROM users WHERE id = ?", [id]);
//     return new Response(JSON.stringify({ message: "User deleted" }), { status: 200 });
//   } catch (err) {
//     return new Response(JSON.stringify({ message: err.message }), { status: 500 });
//   }
// }

import { db } from "@/app/lib/db";

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const { name, email } = await request.json();

    await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
    return new Response(JSON.stringify({ id, name, email }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    return new Response(JSON.stringify({ id }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}
