import { Button, Input } from "antd";
import {
  idSorter,
  nameSorter,
  licenseNumberSorter,
  dobSorter,
  ageSorter,
} from "./sorters";

interface NewRowState {
  name: string;
  license_number: string;
  dob: string;
  age: string;
}

interface ColumnConfig {
  newRow: NewRowState;
  setNewRow: (row: NewRowState) => void;
  filteredDataLength: number;
  handleAdd: () => void;
  handleDelete: (id: number) => void;
}

export const getTableColumns = ({
  newRow,
  setNewRow,
  filteredDataLength,
  handleAdd,
  handleDelete,
}: ColumnConfig) => [
  {
    title: "Id",
    dataIndex: "id",
    sorter: idSorter,
  },
  {
    title: "Name",
    dataIndex: "name",
    sorter: nameSorter,
    render: (_: any, record: any, index: number) => {
      if (index === filteredDataLength) {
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
    sorter: licenseNumberSorter,
    render: (_: any, record: any, index: number) => {
      if (index === filteredDataLength) {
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
    sorter: dobSorter,
    render: (_: any, record: any, index: number) => {
      if (index === filteredDataLength) {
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
    sorter: ageSorter,
    render: (_: any, record: any, index: number) => {
      if (index === filteredDataLength) {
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
      if (index === filteredDataLength) {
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
