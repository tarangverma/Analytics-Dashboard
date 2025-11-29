import React from 'react';

interface Column<T> {
  header: string;
  accessor: (item: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
}

export const Table = <T,>({ data, columns }: TableProps<T>) => {
  return (
    <div className="overflow-x-auto dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
      <table className="w-full text-left text-sm text-gray-500">
        <thead className="bg-gray-50 dark:bg-gray-900 text-xs uppercase text-gray-700 dark:text-gray-200">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className="px-6 py-3">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white dark:bg-gray-800">
          {data.length > 0 ? (
            data.map((item, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-6 py-4">{col.accessor(item)}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr><td colSpan={columns.length} className="p-4 text-center dark:text-gray-200">No data found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};