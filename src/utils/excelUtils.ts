import XLSX from "xlsx";

export class ExcelHelper {
  static readExcel(
    filePath: string,
    sheetName?: string,
  ): Record<string, string>[] {
    // Read the Excel file
    const workbook = XLSX.readFile(filePath);

    // Get the sheet name (provided name or first sheet)
    const selectedSheet = sheetName || workbook.SheetNames[0];

    // Get the worksheet
    const sheet = workbook.Sheets[selectedSheet];

    // Convert Excel data into JSON format
    return XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {
      defval: "",
    });
  }
}
