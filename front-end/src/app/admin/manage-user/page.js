"use client"
import { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import axios from "axios"
import UserForm from "@/components/admin-components/UserForm";

export default function ManageUser() {
 const [users,setUser]=useState(null)
 const [showAddUser, setShowAddUser] = useState(false);

 const fetchUsers = () => {
    axios.get("http://localhost:8080/api/users")
    .then((res)=>{
        setUser(res.data);
    })
    .catch((err)=>{
        console.error(err)
    })
 }

 useEffect(()=>{
    fetchUsers();
 },[])
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Manage Users
          </h1>
          <p className="text-sm text-gray-500">
            Control roles, access, and user details.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Add New Role
          </button>
          <button
            onClick={() => setShowAddUser((prev) => !prev)}
            className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-800"
          >
            {showAddUser ? "Hide Form" : "Add User"}
          </button>
        </div>
      </div>

      {showAddUser && (
        <UserForm
          onClose={() => setShowAddUser(false)}
          onUserCreated={() => fetchUsers()}
        />
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3 text-left">User ID</th>
              <th className="p-3 text-left">Photo</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Password</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users!=null?users.map((user) => (
              <tr
                key={user.userId}
                className="border-t hover:bg-slate-50/70"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-700">
                      {user.iicId.slice(0, 3)}*****
                    </span>
                    <div className="group relative">
                      <Eye className="h-4 w-4 text-slate-500" />
                      <div className="pointer-events-none absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 shadow group-hover:block">
                        {user.iicId}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <img
                    src={`http://localhost:8080/api/users/image/${user.imagePath}`}
                    alt={user.userName}
                    className="h-10 w-10 rounded-full object-cover border border-slate-200"
                  />
                </td>
                <td className="p-3 font-medium text-slate-800">
                  {user.userName}
                </td>
                <td className="p-3 text-slate-600">{user.emailId}</td>
                <td className="p-3 text-slate-500">{user.Password}</td>
                <td className="p-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Admin
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <button className="rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-700 hover:bg-slate-50">
                      Edit User
                    </button>
                    <button className="rounded-md border border-rose-200 px-3 py-1 text-xs text-rose-700 hover:bg-rose-50">
                      Delete User
                    </button>
                    <button className="rounded-md border border-emerald-200 px-3 py-1 text-xs text-emerald-700 hover:bg-emerald-50">
                      Add to Committee
                    </button>
                    <button className="rounded-md border border-amber-200 px-3 py-1 text-xs text-amber-700 hover:bg-amber-50">
                      Remove from Committee
                    </button>
                  </div>
                </td>
              </tr>
            )):
            (
              <tr className="border-t">
                <td colSpan={7} className="p-4 text-center text-slate-500">
                  Loading...
                </td>
              </tr>
            )
            
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
