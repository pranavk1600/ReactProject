import { BrowserRouter, Routes, Route } from "react-router-dom";
import VisitorPage from "./pages/VisitorPage";
import EventPage from "./pages/EventPage";
import { TrailProvider } from "./context/EventContext";

function App() {
  return (
    <TrailProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventPage />} />
        </Routes>
      </BrowserRouter>
    </TrailProvider>
  );
}

export default App;
