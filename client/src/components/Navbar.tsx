interface NavbarProps {
  title?: string;
}

export default function Navbar({ title = 'Health Service Facilities' }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm h-[65px]">
      <div className="flex items-center gap-2">
        <span className="text-red-500 text-3xl font-bold leading-none">+</span>
        <span className="text-lg font-semibold text-gray-800">{title}</span>
      </div>
    
    </nav>
  );
}
