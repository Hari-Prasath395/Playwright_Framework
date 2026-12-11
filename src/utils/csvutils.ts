// Import Node.js's built-in 'fs' (File System) module to read files from disk
import fs from "fs";

// Import the synchronous 'parse' function from 'csv-parse/sync' (not 'csv-parse', which is async/stream-based)
import { parse } from "csv-parse/sync";

// Export a utility class so it can be imported and reused across your test files
export class csvHelper {
  // Define a static method (callable as csvHelper.readCsv(...) without 'new csvHelper()')
  // Takes a file path string and returns an array of objects where keys and values are strings
  static readCsv(filePath: string): Record<string, string>[] {
    // Check if the CSV file actually exists before trying to read it to give a clear error message
    if (!fs.existsSync(filePath)) {
      throw new Error(`CSV file not found at: ${filePath}`);
    }

    // Read the entire file synchronously as a UTF-8 encoded string
    const fileContent = fs.readFileSync(filePath, "utf-8");

    // Parse the CSV string synchronously into an array of key-value objects and cast the return type
    return parse(fileContent, {
      // Treat the first row of the CSV as header keys for each object (e.g., { username: '...', password: '...' })
      columns: true,
      // Ignore any blank lines in the CSV so they don't create empty objects
      skip_empty_lines: true,
      // Automatically remove extra leading/trailing whitespace from all cell values
      trim: true,
    }) as Record<string, string>[];
  }
}
