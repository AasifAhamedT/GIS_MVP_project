import { BrowserRouter, Routes, Route } from "react-router-dom";
import SubmitComplaint from "./pages/SubmitComplaint";
import ComplaintMap from "./pages/ComplaintMap";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SubmitComplaint />} />
        <Route path="/map" element={<ComplaintMap />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;