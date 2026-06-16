/* MARKER-MAKE-KIT-INVOKED */
import { useState } from "react";
import { SearchLanding } from "./components/SearchLanding";
import { DashboardLayout } from "./components/DashboardLayout";
import { ChatBot } from "./components/ChatBot";
import { diseasesDatabase, type Disease } from "./data/diseases";

export default function App() {
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);

  return (
    <div className="size-full bg-background text-foreground" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {selectedDisease ? (
        <DashboardLayout
          disease={selectedDisease}
          onBack={() => setSelectedDisease(null)}
        />
      ) : (
        <SearchLanding onSelectDisease={setSelectedDisease} />
      )}

      <ChatBot disease={selectedDisease} allDiseases={diseasesDatabase} />
    </div>
  );
}
