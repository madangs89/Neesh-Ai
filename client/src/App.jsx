import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import UploadZone from "./components/UploadZone";
import ChatArea from "./components/ChatArea";
import ChatInput from "./components/ChatInput";
import { useChat } from "./hooks/useChat";
import { useDocument } from "./hooks/useDocument";

function App() {
  const { messages, questions, loading, ask, reset } = useChat();
  const { docName, uploading, error, upload, clear } = useDocument();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleUpload = (data) => upload(data, reset);

  const handleReplace = () => {
    clear();
    reset();
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        questions={questions}
        docName={docName}
      />

      <div className="flex flex-col flex-1 min-h-0">
        <Topbar docName={docName} onMenu={() => setSidebarOpen(true)} />

        <div className="flex flex-col flex-1 max-w-4xl w-full mx-auto px-4 overflow-hidden min-h-0">
          <UploadZone
            docName={docName}
            uploading={uploading}
            error={error}
            onUpload={handleUpload}
            onReplace={handleReplace}
          />

          <ChatArea
            messages={messages}
            loading={loading}
            docName={docName}
          />

          <ChatInput onSend={ask} disabled={!docName || loading} />
        </div>
      </div>
    </div>
  );
}

export default App;