export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow w-96">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <input className="w-full mb-3 p-2 border rounded" placeholder="Name" />
        <input className="w-full mb-3 p-2 border rounded" placeholder="Email" />
        <input className="w-full mb-3 p-2 border rounded" placeholder="Password" type="password" />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>
      </div>
    </div>
  );
}
