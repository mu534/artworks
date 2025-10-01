import React from "react";
import ArtworkTable from "./components/ArtworkTable";

const App: React.FC = () => {
  return (
    <div className="p-m-4">
      <h1 className="p-text-center p-mb-4">🎨 Artworks Explorer</h1>
      <ArtworkTable />
    </div>
  );
};

export default App;
