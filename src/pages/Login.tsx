export default function Login() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Login</h2>
      <form className="flex flex-col gap-2 mt-4">
        <input type="email" placeholder="Email" className="border p-2 rounded" />
        <input type="password" placeholder="Password" className="border p-2 rounded" />
        <button className="bg-blue-500 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
}
