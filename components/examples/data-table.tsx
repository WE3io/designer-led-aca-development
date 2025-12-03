"use client";

/**
 * PATTERN: data-table
 *
 * Example component demonstrating a data table pattern.
 * This pattern can be used as a reference for Copilot inline completions.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TableRow {
  id: string;
  name: string;
  status: string;
  date: string;
}

const exampleData: TableRow[] = [
  { id: "1", name: "Project Alpha", status: "Active", date: "2024-01-15" },
  { id: "2", name: "Project Beta", status: "Completed", date: "2024-01-20" },
  { id: "3", name: "Project Gamma", status: "Active", date: "2024-01-25" },
];

export function DataTableExample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="h-12 px-4 text-left align-middle font-medium">
                  Name
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium">
                  Status
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {exampleData.map((row) => (
                <tr key={row.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">{row.name}</td>
                  <td className="p-4 align-middle">{row.status}</td>
                  <td className="p-4 align-middle">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

