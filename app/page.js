// "use client";

// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const fetchUsers = async () => {
//     const res = await axios.get("/api/users");
//     setUsers(res.data);
//   };

// useEffect(() => {
//   // define an async function inside the effect
//   const getUsers = async () => {
//     try {
//       const res = await axios.get("/api/users");
//       setUsers(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   getUsers(); // call it
// }, []);


//   const addUser = async () => {
//     const res = await axios.post("/api/users", { name, email });
//     setUsers([...users, res.data]);
//     setName("");
//     setEmail("");
//   };

//   const deleteUser = async (id) => {
//     await axios.delete(`/api/users/${id}`);
//     setUsers(users.filter(u => u.id !== id));
//   };

//   const updateUser = async (id) => {
//     const newName = prompt("New name?");
//     const newEmail = prompt("New email?");
//     if (!newName || !newEmail) return;
//     const res = await axios.put(`/api/users/${id}`, { name: newName, email: newEmail });
//     setUsers(users.map(u => (u.id === id ? res.data : u)));
//   };

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold mb-4">Users</h1>

//       <input
//         placeholder="Name"
//         value={name}
//         onChange={e => setName(e.target.value)}
//         className="border p-1 mr-2"
//       />
//       <input
//         placeholder="Email"
//         value={email}
//         onChange={e => setEmail(e.target.value)}
//         className="border p-1 mr-2"
//       />
//       <button onClick={addUser} className="border px-2 py-1">Add User</button>

//       <ul className="mt-4">
//         {users.map(user => (
//           <li key={user.id} className="mb-2">
//             {user.name} ({user.email})
//             <button onClick={() => updateUser(user.id)} className="ml-2 text-blue-500">Edit</button>
//             <button onClick={() => deleteUser(user.id)} className="ml-2 text-red-500">Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Fetch users from DB
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("/api/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  // Add user
  const addUser = async () => {
    try {
      const res = await axios.post("/api/users", { name, email });
      setUsers([...users, res.data]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
    }
  };

  // Update user
  const updateUser = async (id) => {
    const newName = prompt("New name?");
    const newEmail = prompt("New email?");
    if (!newName || !newEmail) return;

    try {
      const res = await axios.put(`/api/users/${id}`, { name: newName, email: newEmail });
      setUsers(users.map(u => (u.id === id ? res.data : u)));
    } catch (err) {
      console.error(err);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Users</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-1 mr-2"
      />
      <button onClick={addUser} className="border px-2 py-1">Add User</button>

      <ul className="mt-4">
        {users.map(user => (
          <li key={user.id} className="mb-2">
            {user.name} ({user.email})
            <button onClick={() => updateUser(user.id)} className="ml-2 text-blue-500">Edit</button>
            <button onClick={() => deleteUser(user.id)} className="ml-2 text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

