import { useEffect, useState } from "react";
import { Table, Button, Input, message } from "antd";
import { getNurses, addNurse, deleteNurse } from "../api/nurseApi";
import { downloadCSV, downloadExcel } from "../utils/downloadHelpers";
import { getTableColumns } from "../utils/tableColumns";

const NurseList = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [newRow, setNewRow] = useState({
    name: "",
    license_number: "",
    dob: "",
    age: "",
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getNurses();
      setData(res);
      setFilteredData(res);
    } catch (error) {
      message.error("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = (value: string) => {
    setSearchText(value);
    const lower = value.toLowerCase();

    const filtered = data.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(lower)
      )
    );
    setFilteredData(filtered);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteNurse(id);
      message.success("Deleted successfully");
      fetchData();
    } catch (error) {
      message.error("Delete failed");
    }
  };

  const handleAdd = async () => {
    if (
      !newRow.name.trim() ||
      !newRow.license_number.trim() ||
      !newRow.dob.trim() ||
      !newRow.age.trim()
    ) {
      message.warning("Please fill all fields before adding");
      return;
    }

    try {
      await addNurse(newRow);
      message.success("Added successfully");
      setNewRow({ name: "", license_number: "", dob: "", age: "" });
      fetchData();
    } catch (error) {
      message.error("Add failed");
    }
  };

  const columns = getTableColumns({
    newRow,
    setNewRow,
    filteredDataLength: filteredData.length,
    handleAdd,
    handleDelete,
  });

  const tableData = [...filteredData, { id: null }];

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ textAlign: "center", marginBottom: 0, fontWeight: 500 }}>
        Nurse Management
      </h2>
      <p style={{ textAlign: "center", color: "#666", marginBottom: 24 }}>
        CRUD Operations Using Node.js With MySQL
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Input
          placeholder="Search Here"
          style={{ width: 200 }}
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          allowClear
        />
        <Button onClick={() => downloadCSV(filteredData)}>Download CSV</Button>
        <Button onClick={() => downloadExcel(filteredData)}>
          Download Excel
        </Button>
      </div>

      <Table
        bordered
        loading={loading}
        columns={columns}
        dataSource={tableData}
        pagination={false}
        rowKey={(record) => record.id || null}
      />
    </div>
  );
};

export default NurseList;
