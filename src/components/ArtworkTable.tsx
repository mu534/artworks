import React, { useEffect, useState, useMemo } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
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

  const isRowSelected = (id: number) => selectedIds.has(id);
  const toggleSelectRow = (id: number) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedIds(newSelected);
  };

  const selectedArtworks = useMemo(
    () => artworks.filter((art) => isRowSelected(art.id)),
    [artworks, selectedIds]
  );

  const selectedCount = useMemo(() => selectedIds.size, [selectedIds.size]);

  const codeTemplate = (rowData: Artwork) => <span>{rowData.id}</span>;

  const handleSubmit = () => {
    console.log("Selected Artworks:", Array.from(selectedIds));
    alert(`Submitted ${selectedCount} selected artworks!`);
  };

  const selectedCheckboxTemplate = (rowData: Artwork) => (
    <Checkbox
      checked={true}
      onChange={() => toggleSelectRow(rowData.id)}
      style={{ margin: "0 auto" }}
    />
  );

  const mainHeaderStyle = {
    backgroundColor: "#f5f5f5",
    color: "#666",
    fontWeight: 600,
    padding: "12px 8px",
    borderBottom: "2px solid #90caf9",
    borderRight: "1px solid #e0e0e0",
  };
  const mainRowStyle = {
    padding: "12px 8px",
    borderRight: "1px solid #e0e0e0",
    color: "#333",
  };
  const selectedHeaderStyle = {
    backgroundColor: "#f5f5f5",
    color: "#666",
    fontWeight: 500,
    padding: "10px 8px",
    borderBottom: "1px solid #ddd",
    borderRight: "1px solid #e0e0e0",
  };
  const selectedRowStyleDetail = {
    padding: "10px 8px",
    borderRight: "1px solid #e0e0e0",
    color: "#333",
  };
  const cardHeaderStyle = {
    backgroundColor: "#f5f5f5",
    borderBottom: "1px solid #ddd",
    color: "#333",
    padding: "12px 16px",
    fontWeight: 500,
  };

  return (
    <div style={{ padding: "1rem" }}>
      <DataTable
        value={artworks}
        selection={artworks.filter((a) => isRowSelected(a.id))} // PrimeReact expects selected row objects
        onSelectionChange={(e) =>
          setSelectedIds(new Set(e.value.map((a: Artwork) => a.id)))
        }
        selectionMode="checkbox"
        dataKey="id"
        paginator
        first={(currentPage - 1) * ROWS_PER_PAGE}
        rows={ROWS_PER_PAGE}
        totalRecords={totalRecords}
        lazy
        onPage={onPage}
        loading={loading}
        responsiveLayout="scroll"
        emptyMessage="No artworks found"
        showGridlines
        stripedRows={false}
        tableStyle={{ minWidth: "50rem", border: "1px solid #e0ee0" }}
        selectionPageOnly
      >
        <Column
          selectionMode="multiple"
          headerStyle={mainHeaderStyle}
          style={{ width: "3rem" }}
        />
        <Column
          field="id"
          header="Code"
          body={codeTemplate}
          headerStyle={mainHeaderStyle}
          bodyStyle={mainRowStyle}
        />
        <Column
          field="title"
          header="Name"
          sortable
          headerStyle={mainHeaderStyle}
          bodyStyle={mainRowStyle}
          style={{ minWidth: "16rem" }}
        />
        <Column
          field="place_of_origin"
          header="Category"
          sortable
          headerStyle={mainHeaderStyle}
          bodyStyle={mainRowStyle}
          style={{ minWidth: "12rem" }}
        />
      </DataTable>

      <Card title={`Selected Rows (${selectedCount})`} style={cardHeaderStyle}>
        {selectedCount === 0 ? (
          <div
            style={{
              padding: "20px",
              textAlign: "center",
              color: "#999",
              fontStyle: "italic",
              border: "1px dashed #ddd",
              borderRadius: "4px",
              margin: "10px 0",
            }}
          >
            <p>Select rows...</p>
          </div>
        ) : (
          <>
            <DataTable
              value={selectedArtworks}
              responsiveLayout="scroll"
              showGridlines
              tableStyle={{ minWidth: "50rem", border: "1px solid #e0e0e0" }}
              pt={{
                headerRow: { style: selectedHeaderStyle },
              }}
            >
              <Column
                header=" "
                body={selectedCheckboxTemplate}
                headerStyle={selectedHeaderStyle}
                style={{ width: "3rem" }}
              />
              <Column
                field="id"
                header="Code"
                body={codeTemplate}
                headerStyle={selectedHeaderStyle}
                bodyStyle={selectedRowStyleDetail}
              />
              <Column
                field="title"
                header="Name"
                headerStyle={selectedHeaderStyle}
                bodyStyle={selectedRowStyleDetail}
                style={{ minWidth: "16rem" }}
              />
              <Column
                field="place_of_origin"
                header="Category"
                headerStyle={selectedHeaderStyle}
                bodyStyle={selectedRowStyleDetail}
                style={{ minWidth: "12rem" }}
              />
            </DataTable>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "16px 0",
              }}
            >
              <Button
                label="Submit"
                icon="pi pi-check"
                style={{
                  backgroundColor: "#4caf50",
                  borderColor: "#4caf50",
                  padding: "8px 20px",
                  fontWeight: 500,
                  color: "white",
                }}
                onClick={handleSubmit}
              />
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default ArtworkTable;
