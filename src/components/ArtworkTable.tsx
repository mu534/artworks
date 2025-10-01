// src/components/ArtworkTable.tsx
import React, { useEffect, useState } from "react";
import { DataTable, DataTablePageEvent } from "primereact/datatable";
import { Column } from "primereact/column";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Artwork } from "../types/types";
import { fetchArtworks } from "../api/artworkApi";

const ROWS_PER_PAGE = 10;

const ArtworkTable: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const loadPage = async (page: number) => {
    setLoading(true);
    const { data, total } = await fetchArtworks(page, ROWS_PER_PAGE);
    setArtworks(data);
    setTotalRecords(total);
    setLoading(false);
  };

  useEffect(() => {
    loadPage(currentPage);
  }, [currentPage]);

  const onPage = (event: DataTablePageEvent) => setCurrentPage(event.page! + 1);

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      updated.has(id) ? updated.delete(id) : updated.add(id);
      return updated;
    });
  };

  const toggleSelectAll = (selectAll: boolean) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      artworks.forEach((art) => (selectAll ? updated.add(art.id) : updated.delete(art.id)));
      return updated;
    });
  };

  const rowCheckboxTemplate = (rowData: Artwork) => (
    <Checkbox
      checked={selectedIds.has(rowData.id)}
      onChange={() => toggleSelect(rowData.id)}
    />
  );

  return (
    <div className="p-m-4">
      <h2 className="p-mb-3">Art Institute of Chicago Artworks</h2>

      {/* Custom Selection Panel */}
      <div className="p-card p-p-3 p-mb-3">
        <h4>Selection Panel</h4>
        <div className="p-mb-2">
          <Button
            label="Select All on Page"
            icon="pi pi-check"
            className="p-button-success p-mr-2"
            onClick={() => toggleSelectAll(true)}
          />
          <Button
            label="Deselect All on Page"
            icon="pi pi-times"
            className="p-button-danger"
            onClick={() => toggleSelectAll(false)}
          />
        </div>
        <div>
          <strong>Selected IDs:</strong>{" "}
          {[...selectedIds].join(", ") || "None"}
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        value={artworks}
        paginator
        first={(currentPage - 1) * ROWS_PER_PAGE}
        rows={ROWS_PER_PAGE}
        totalRecords={totalRecords}
        lazy
        onPage={onPage}
        loading={loading}
        responsiveLayout="scroll"
        emptyMessage="No artworks found"
      >
        <Column header="Select" body={rowCheckboxTemplate}></Column>
        <Column field="title" header="Title" sortable></Column>
        <Column field="place_of_origin" header="Place of Origin" sortable></Column>
        <Column field="artist_display" header="Artist" sortable></Column>
        <Column field="inscriptions" header="Inscriptions"></Column>
        <Column field="date_start" header="Date Start" sortable></Column>
        <Column field="date_end" header="Date End" sortable></Column>
      </DataTable>
    </div>
  );
};

export default ArtworkTable;
