import Link from "next/link";
export function AdminSidebar() {
  return (
    <aside className="w-60 shrink-0 border-r bg-white p-4">
      <div className="mb-4 text-lg font-semibold">Nodewave</div>
      <nav className="space-y-2">
        <Link className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50" href="/admin">To do</Link>
      </nav>
    </aside>
  );
}
