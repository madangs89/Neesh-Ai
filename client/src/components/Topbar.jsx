import { Menu } from "lucide-react";

const Topbar = ({ docName, onMenu }) => {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b bg-white">

      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="md:hidden">
          <Menu size={20} />
        </button>
        <span className="font-semibold">RAG Chat</span>
      </div>

      {docName && (
        <span className="text-xs text-gray-500 truncate max-w-[120px]">
          {docName}
        </span>
      )}
    </header>
  );
};

export default Topbar;