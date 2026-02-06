import React from "react";
import { Eye } from "lucide-react";

const users = [
  {
    id: 1,
    userId: "IIC00012345",
    name: "Amit Sharma",
    email: "amit.sharma@example.com",
    password: "••••••••",
    photo: "/images/default/man.png",
    role: "ADMIN",
  },
  {
    id: 2,
    userId: "IIC00045678",
    name: "Riya Das",
    email: "riya.das@example.com",
    password: "••••••••",
    photo: "/images/default/woman.png",
    role: "COORDINATOR",
  },
  {
    id: 3,
    userId: "IIC00098765",
    name: "Sourav Sen",
    email: "sourav.sen@example.com",
    password: "••••••••",
    photo: "/images/default/man.png",
    role: "MEMBER",
  },
];

export default function ManageUser() {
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
          <button className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-800">
            Add User
          </button>
        </div>
      </div>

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
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-slate-50/70"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-700">
                      {user.userId.slice(0, 3)}*****
                    </span>
                    <div className="group relative">
                      <Eye className="h-4 w-4 text-slate-500" />
                      <div className="pointer-events-none absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 shadow group-hover:block">
                        {user.userId}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <img
                    src={user.photo}
                    alt={user.name}
                    className="h-10 w-10 rounded-full object-cover border border-slate-200"
                  />
                </td>
                <td className="p-3 font-medium text-slate-800">
                  {user.name}
                </td>
                <td className="p-3 text-slate-600">{user.email}</td>
                <td className="p-3 text-slate-500">{user.password}</td>
                <td className="p-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {user.role}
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
                      Promote
                    </button>
                    <button className="rounded-md border border-amber-200 px-3 py-1 text-xs text-amber-700 hover:bg-amber-50">
                      Demote
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
