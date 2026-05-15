import { Routes, Route } from "react-router-dom";
import { SiteShell } from "./components/SiteShell";
import Home from "./pages/Home";
import Buyer from "./pages/Buyer";
import Seller from "./pages/Seller";
import Agent from "./pages/Agent";
import TitleEscrow from "./pages/TitleEscrow";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buyer" element={<Buyer />} />
        <Route path="/seller" element={<Seller />} />
        <Route path="/agent" element={<Agent />} />
        <Route path="/title-escrow" element={<TitleEscrow />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteShell>
  );
}

export default App;
