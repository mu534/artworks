// src/components/ArtworkTable.tsx
import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import type { DataTablePageEvent } from "primereact/datatable";
import type { Artwork } from "../types/types";
import { fetchArtworks } from "../api/artworkApi";

const ROWS_PER_PAGE = 10;

const ArtworkTable: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const [selectAllAcrossPages, setSelectAllAcrossPages] = useState(false);
  const [excludedIds, setExcludedIds] = useState<Set<number>>(new Set());

  // Fetch page data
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

  // Pagination
  const onPage = (event: DataTablePageEvent) => setCurrentPage(event.page! + 1);

  // Row selection logic
  const isRowSelected = (id: number) =>
    selectAllAcrossPages ? !excludedIds.has(id) : selectedIds.has(id);

  const toggleSelectRow = (id: number) => {
    if (selectAllAcrossPages) {
      const newExcluded = new Set(excludedIds);
      if (newExcluded.has(id)) newExcluded.delete(id);
      else newExcluded.add(id);
      setExcludedIds(newExcluded);
    } else {
      const newSelected = new Set(selectedIds);
      if (newSelected.has(id)) newSelected.delete(id);
      else newSelected.add(id);
      setSelectedIds(newSelected);
    }
  };

  const toggleSelectAllOnPage = (selectAll: boolean) => {
    if (selectAllAcrossPages) {
      const newExcluded = new Set(excludedIds);
      artworks.forEach((art) => {
        if (selectAll) newExcluded.delete(art.id);
        else newExcluded.add(art.id);
      });
      setExcludedIds(newExcluded);
    } else {
      const newSelected = new Set(selectedIds);
      artworks.forEach((art) => {
        if (selectAll) newSelected.add(art.id);
        else newSelected.delete(art.id);
      });
      setSelectedIds(newSelected);
    }
  };

  // Row checkbox template
  const rowCheckboxTemplate = (rowData: Artwork) => (
    <Checkbox
      checked={isRowSelected(rowData.id)}
      onChange={() => toggleSelectRow(rowData.id)}
    />
  );

  return (
    <div className="p-m-4">
      {/* Sticky Selection Summary */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "#F5F5F5",
          zIndex: 10,
          padding: "12px 20px",
          borderBottom: "1px solid #B4B6B7",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          borderRadius: "6px",
          marginBottom: "1rem",
        }}
      >
        <h4 style={{ color: "#168E6A", margin: 0 }}>Selection Summary</h4>
        <p style={{ margin: 0, color: "#292D32" }}>
          Total Selected:{" "}
          {selectAllAcrossPages
            ? totalRecords - excludedIds.size
            : selectedIds.size}
        </p>
        <div>
          <Button
            label="Select All Across Pages"
            icon="pi pi-check"
            className="p-button-success p-mr-2"
            style={{ backgroundColor: "#FBBO3B", borderColor: "#FBBO3B" }}
            onClick={() => {
              setSelectAllAcrossPages(true);
              setExcludedIds(new Set());
              setSelectedIds(new Set());
            }}
          />
          <Button
            label="Deselect All Across Pages"
            icon="pi pi-times"
            className="p-button-danger"
            style={{ backgroundColor: "#FF6B6B", borderColor: "#FF6B6B" }}
            onClick={() => {
              setSelectAllAcrossPages(false);
              setExcludedIds(new Set());
              setSelectedIds(new Set());
            }}
          />
        </div>
      </div>

      {/* Page Selection Panel */}
      <div
        className="p-card p-p-3 p-mb-3"
        style={{
          backgroundColor: "#F5F5F5",
          borderRadius: "6px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        }}
      >
        <h4 style={{ color: "#168E6A" }}>Page Selection Panel</h4>
        <div>
          <Button
            label="Select All on Page"
            icon="pi pi-check"
            className="p-button-success p-mr-2"
            style={{ backgroundColor: "#FBBO3B", borderColor: "#FBBO3B" }}
            onClick={() => toggleSelectAllOnPage(true)}
          />
          <Button
            label="Deselect All on Page"
            icon="pi pi-times"
            className="p-button-warning"
            style={{ backgroundColor: "#FF6B6B", borderColor: "#FF6B6B" }}
            onClick={() => toggleSelectAllOnPage(false)}
          />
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
        <Column
          field="place_of_origin"
          header="Place of Origin"
          sortable
        ></Column>
        <Column field="artist_display" header="Artist" sortable></Column>
        <Column field="inscriptions" header="Inscriptions"></Column>
        <Column field="date_start" header="Date Start" sortable></Column>
        <Column field="date_end" header="Date End" sortable></Column>
      </DataTable>
    </div>
  );
};

export default ArtworkTable;
