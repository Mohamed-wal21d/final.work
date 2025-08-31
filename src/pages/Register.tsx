export default function Register() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Register</h2>
      <form className="flex flex-col gap-2 mt-4">
        <input type="text" placeholder="Name" className="border p-2 rounded" />
        <input type="email" placeholder="Email" className="border p-2 rounded" />
        <input type="password" placeholder="Password" className="border p-2 rounded" />
        <button className="bg-green-500 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
}
