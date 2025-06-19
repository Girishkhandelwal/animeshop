    export default function Header() {
  return (
    <header className="bg-black text-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className="text-2xl font-bold tracking-wide">
        GOJO<span className="text-blue-500">VISUALS</span>
      </div>
      <nav className="space-x-6 text-sm uppercase tracking-widest">
        <a href="#" className="hover:text-blue-400">Home</a>
        <a href="#" className="hover:text-blue-400">Collections</a>
        <a href="#" className="hover:text-blue-400">About</a>
        <a href="#" className="hover:text-blue-400">Contact</a>
      </nav>
      <div className="text-xl">
        🛒
      </div>
    </header>
  );
}