import { useEffect, useState } from "react";
import { Table, Button, Input, message } from "antd";
import { getNurses, deleteNurse } from "../api/nurseApi";
import * as XLSX from "xlsx";

const NurseList = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);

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
    { title: "Id", dataIndex: "id", sorter: (a: any, b: any) => a.id - b.id },
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: "License Number",
      dataIndex: "license_number",
      sorter: (a: any, b: any) =>
        a.license_number.localeCompare(b.license_number),
    },
    {
      title: "Date of Birth",
      dataIndex: "dob",
      sorter: (a: any, b: any) => a.dob.localeCompare(b.dob),
    },
    {
      title: "Age",
      dataIndex: "age",
      sorter: (a: any, b: any) => a.age - b.age,
    },
    {
      title: "Action",
      render: (_: any, record: any) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Remove
        </Button>
      ),
    },
  ];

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
        dataSource={filteredData}
        pagination={false}
        rowKey="id"
      />
    </div>
  );
};

export default NurseList;
