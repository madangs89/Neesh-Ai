import { X } from "lucide-react";

const Sidebar = ({ open, setOpen, questions, docName }) => {
  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static z-50 top-0 left-0 h-full w-64 bg-white border-r
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-semibold">Neesh AI</span>
          <button onClick={() => setOpen(false)} className="md:hidden">
            <X size={18} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-6 text-sm">

          {docName && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Document</p>
              <p className="truncate font-medium">{docName}</p>
            </div>
          )}

          <div>
            <p className="text-xs text-gray-400 mb-2">Questions</p>
            {questions.length === 0 ? (
              <p className="text-gray-300 text-xs">No questions yet</p>
            ) : (
              <ul className="space-y-2">
                {questions.map((q, i) => (
                  <li key={i} className="text-gray-600 text-xs">
                    • {q}
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>
      </aside>
    </>
  );
};

export default Sidebar;