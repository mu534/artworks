import React from "react";
import ArtworkTable from "./components/ArtworkTable";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";

const App: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-center mb-4">Artworks Explorer</h1>
      <ArtworkTable />
    </div>
  );
};

export default App;
