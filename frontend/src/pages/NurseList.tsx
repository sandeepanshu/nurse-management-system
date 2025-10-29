import { useEffect, useState } from "react";
import { Table, Button, Input, message } from "antd";
import { getNurses, addNurse, deleteNurse } from "../api/nurseApi";
import * as XLSX from "xlsx";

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

  // 🔍 Search logic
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

  const downloadCSV = () => {
    const csv = [
      ["ID", "Name", "License Number", "Date of Birth", "Age"],
      ...filteredData.map((row) => [
        row.id,
        row.name,
        row.license_number,
        row.dob,
        row.age,
      ]),
    ]
      .map((r) => r.join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nurses.csv";
    a.click();
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Nurses");
    XLSX.writeFile(wb, "nurses.xlsx");
  };

  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      sorter: (a: any, b: any) => a.id - b.id,
    },
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a: any, b: any) => a.name?.localeCompare(b.name),
      render: (_: any, record: any, index: number) => {
        if (index === filteredData.length) {
          return (
            <Input
              value={newRow.name}
              onChange={(e) => setNewRow({ ...newRow, name: e.target.value })}
              variant="borderless"
              style={{ background: "transparent" }}
            />
          );
        }
        return record.name;
      },
    },
    {
      title: "License Number",
      dataIndex: "license_number",
      sorter: (a: any, b: any) =>
        a.license_number?.localeCompare(b.license_number),
      render: (_: any, record: any, index: number) => {
        if (index === filteredData.length) {
          return (
            <Input
              value={newRow.license_number}
              onChange={(e) =>
                setNewRow({ ...newRow, license_number: e.target.value })
              }
              variant="borderless"
              style={{ background: "transparent" }}
            />
          );
        }
        return record.license_number;
      },
    },
    {
      title: "Date of Birth",
      dataIndex: "dob",
      sorter: (a: any, b: any) =>
        new Date(a.dob).getTime() - new Date(b.dob).getTime(),
      render: (_: any, record: any, index: number) => {
        if (index === filteredData.length) {
          return (
            <Input
              value={newRow.dob}
              onChange={(e) => setNewRow({ ...newRow, dob: e.target.value })}
              variant="borderless"
              style={{ background: "transparent" }}
            />
          );
        }
        return record.dob;
      },
    },
    {
      title: "Age",
      dataIndex: "age",
      sorter: (a: any, b: any) => a.age - b.age,
      render: (_: any, record: any, index: number) => {
        if (index === filteredData.length) {
          return (
            <Input
              value={newRow.age}
              onChange={(e) => setNewRow({ ...newRow, age: e.target.value })}
              variant="borderless"
              style={{ background: "transparent" }}
            />
          );
        }
        return record.age;
      },
    },
    {
      title: "Action",
      render: (_: any, record: any, index: number) => {
        if (index === filteredData.length) {
          return (
            <Button type="primary" onClick={handleAdd}>
              Add Row
            </Button>
          );
        }
        return (
          <Button danger onClick={() => handleDelete(record.id)}>
            Remove
          </Button>
        );
      },
    },
  ];

  // Append an empty row at the bottom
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
        <Button onClick={downloadCSV}>Download CSV</Button>
        <Button onClick={downloadExcel}>Download Excel</Button>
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
