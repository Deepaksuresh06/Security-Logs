import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import UploadLogs from "./pages/UploadLogs";
import UploadHistory from "./pages/UploadHistory";
import Threats from "./pages/Threats";
import LogDetails from "./pages/LogDetails";
import NotFound from "./pages/NotFound";

export default function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload-logs" element={<UploadLogs />}/>
        <Route path="/upload-history" element={<UploadHistory />}/>
        <Route path="/threats" element={<Threats />}/>
        <Route path="/logs/:logFileId" element={<LogDetails />}/>
        <Route path="*" element={<NotFound />}/>
      </Routes>
    </BrowserRouter>
  );
}