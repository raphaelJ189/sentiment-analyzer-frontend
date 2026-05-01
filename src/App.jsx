import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import SingleAnalysisPage from "./pages/SingleAnalysisPage";
import BatchAnalysisPage from "./pages/BatchAnalysisPage";
import FileUploadPage from "./pages/FileUploadPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SingleAnalysisPage />} />
        <Route path="batch" element={<BatchAnalysisPage />} />
        <Route path="upload" element={<FileUploadPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
