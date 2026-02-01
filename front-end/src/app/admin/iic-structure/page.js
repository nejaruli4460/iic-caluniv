"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = 5;

export default function IICAdminPage() {
  const [activeTab, setActiveTab] = useState("faculty");
  const [faculty, setFaculty] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  // Edit modal
  const [editingItem, setEditingItem] = useState(null);
  const [editingType, setEditingType] = useState(null);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    async function loadData() {
      try {
        const facultyRes = await axios.get("/JSON/faculty.json");
        const studentRes = await axios.get("/JSON/student.json");

        setFaculty(Array.isArray(facultyRes.data) ? facultyRes.data : []);
        setStudents(Array.isArray(studentRes.data) ? studentRes.data : []);
      } catch (err) {
        console.error("Load error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Reset page on tab or search change
  useEffect(() => {
    setPage(1);
  }, [activeTab, search]);

  if (loading) {
    return <div className="p-10 text-center">Loading Admin Panel...</div>;
  }

  /* ================= FILTER ================= */
  const filteredFaculty = faculty.filter(f =>
    f.name?.toLowerCase().includes(search.toLowerCase()) ||
    f.role?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStudents = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.team?.toLowerCase().includes(search.toLowerCase()) ||
    s.department?.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= PAGINATION ================= */
  function paginate(data) {
    const start = (page - 1) * PAGE_SIZE;
    return data.slice(start, start + PAGE_SIZE);
  }

  function PaginationHeader({ total }) {
    const totalPages = Math.ceil(total / PAGE_SIZE);
    const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
    const end = Math.min(page * PAGE_SIZE, total);

    return (
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm text-gray-600">
          Showing {start}–{end} of {total}
        </p>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="p-2 border rounded disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage(p => p + 1)}
            className="p-2 border rounded disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  /* ================= IMAGE UPLOAD ================= */
  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be under 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditingItem(prev => ({
        ...prev,
        img: reader.result
      }));
    };
    reader.readAsDataURL(file);
  }

  /* ================= SAVE EDIT ================= */
  function handleSave() {
    if (editingType === "faculty") {
      setFaculty(prev =>
        prev.map(f => (f.name === editingItem.name ? editingItem : f))
      );
    } else {
      setStudents(prev =>
        prev.map(s => (s.id === editingItem.id ? editingItem : s))
      );
    }
    setEditingItem(null);
    setEditingType(null);
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        IIC Structure Admin Panel
      </h1>

      {/* ================= TABS ================= */}
      <div className="flex gap-4 mb-6">
        {["faculty", "student"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded ${
              activeTab === tab
                ? "bg-blue-900 text-white"
                : "bg-gray-200"
            }`}
          >
            {tab === "faculty"
              ? "Faculty Coordinators"
              : "Student Coordinators"}
          </button>
        ))}
      </div>

      {/* ================= SEARCH ================= */}
      <input
        type="text"
        placeholder={`Search ${activeTab}...`}
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="mb-4 w-full md:w-1/3 px-4 py-2 border rounded"
      />

      {/* ================= FACULTY ================= */}
      {activeTab === "faculty" && (
        <>
          <PaginationHeader total={filteredFaculty.length} />
          <table className="w-full border">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-3">Avatar</th>
                <th className="p-3">Name</th>
                <th className="p-3">Role</th>
                <th className="p-3">Department</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginate(filteredFaculty).map((f, i) => (
                <tr key={i} className="text-center border-t">
                  <td className="p-2">
                    <img
                      src={f.img || "/images/default/man.png"}
                      onError={e => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/default/man.png";
                      }}
                      className="w-9 h-9 rounded-full mx-auto object-cover"
                    />
                  </td>
                  <td className="p-3">{f.name}</td>
                  <td className="p-3">{f.role}</td>
                  <td className="p-3">{f.department || "-"}</td>
                  <td className="p-3">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => {
                        setEditingItem({ ...f });
                        setEditingType("faculty");
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ================= STUDENTS ================= */}
      {activeTab === "student" && (
        <>
          <PaginationHeader total={filteredStudents.length} />
          <table className="w-full border">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-3">Avatar</th>
                <th className="p-3">Name</th>
                <th className="p-3">Team</th>
                <th className="p-3">Role</th>
                <th className="p-3">Department</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginate(filteredStudents).map(s => (
                <tr key={s.id} className="text-center border-t">
                  <td className="p-2">
                    <img
                      src={s.img || "/images/default/man.png"}
                      className="w-9 h-9 rounded-full mx-auto object-cover"
                    />
                  </td>
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.team}</td>
                  <td className="p-3">
                    {s.role === "TEAM_LEAD"
                      ? "Team Lead"
                      : "Coordinator"}
                  </td>
                  <td className="p-3">{s.department}</td>
                  <td className="p-3">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => {
                        setEditingItem({ ...s });
                        setEditingType("student");
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ================= EDIT MODAL ================= */}
      {editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-[420px]">
            <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

            <div className="flex justify-center mb-4">
              <img
                src={editingItem.img || "/images/default/man.png"}
                className="w-20 h-20 rounded-full object-cover border"
              />
            </div>

            <input
              type="file"
              accept="image/*"
              className="mb-3 w-full text-sm"
              onChange={handleImageUpload}
            />

            <input
              className="border p-2 w-full mb-2"
              value={editingItem.name}
              onChange={e =>
                setEditingItem({ ...editingItem, name: e.target.value })
              }
              placeholder="Name"
            />

            {"team" in editingItem && (
              <input
                className="border p-2 w-full mb-2"
                value={editingItem.team}
                onChange={e =>
                  setEditingItem({ ...editingItem, team: e.target.value })
                }
                placeholder="Team"
              />
            )}

            <div className="flex justify-end gap-2 mt-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setEditingItem(null)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-900 text-white rounded"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
