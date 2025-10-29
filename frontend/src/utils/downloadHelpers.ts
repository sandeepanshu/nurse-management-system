import * as XLSX from "xlsx";

/**
 * Format value for CSV export
 */
const formatForCSV = (value: any): string => {
  if (value === null || value === undefined) return "";
  const stringValue = String(value);
  // Always quote values to prevent Excel auto-conversion
  return `"${stringValue.replace(/"/g, '""')}"`;
};

/**
 * Download data as CSV file
 */
export const downloadCSV = (data: any[], filename: string = "nurses.csv") => {
  const csv = [
    ["ID", "Name", "License Number", "Date of Birth", "Age"],
    ...data.map((row) => [
      row.id,
      formatForCSV(row.name),
      formatForCSV(row.license_number),
      formatForCSV(row.dob),
      row.age,
    ]),
  ]
    .map((r) => r.join(","))
    .join("\n");

  // Add BOM for better Excel compatibility
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

/**
 * Download data as Excel file
 */
export const downloadExcel = (
  data: any[],
  filename: string = "nurses.xlsx"
) => {
  // Prepare data with proper formatting
  const formattedData = data.map((row) => ({
    ID: row.id,
    Name: row.name,
    "License Number": row.license_number,
    "Date of Birth": row.dob,
    Age: row.age,
  }));

  const ws = XLSX.utils.json_to_sheet(formattedData);

  // Set column widths
  ws["!cols"] = [
    { wch: 5 }, // ID
    { wch: 20 }, // Name
    { wch: 15 }, // License Number
    { wch: 15 }, // Date of Birth
    { wch: 5 }, // Age
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Nurses");
  XLSX.writeFile(wb, filename);
};
