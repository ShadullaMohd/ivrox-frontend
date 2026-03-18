import React from 'react';
import { FileEdit, Trash2, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

export default function DynamicTable({ data, columns, onEdit, onDelete }) {
  if (!columns || columns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-surface-200 shadow-sm text-surface-500">
        <Inbox className="h-12 w-12 text-surface-300 mb-4" />
        <p className="font-medium text-lg text-surface-900">No View Configured</p>
        <p className="text-sm mt-1">Configure metadata columns to generate this table.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-fade-in shadow-sm rounded-2xl bg-white border border-surface-200 overflow-hidden">
      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-surface-200 mt-2">
              <thead className="bg-surface-50 border-b border-surface-200">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-surface-500 uppercase tracking-widest"
                    >
                      {column.label || column.key}
                    </th>
                  ))}
                  {(onEdit || onDelete) && (
                    <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-surface-500 uppercase tracking-widest w-[120px]">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 bg-white">
                {(!data || data.length === 0) ? (
                  <tr>
                    <td colSpan={columns.length + (onEdit || onDelete ? 1 : 0)} className="px-6 py-12 text-center">
                       <div className="flex flex-col items-center justify-center">
                         <div className="bg-surface-50 h-16 w-16 rounded-full flex items-center justify-center mb-4">
                           <Inbox className="text-surface-400 h-8 w-8" />
                         </div>
                         <span className="text-surface-900 font-medium">No records found</span>
                         <span className="text-surface-500 text-sm mt-1">Get started by creating a new entry.</span>
                       </div>
                    </td>
                  </tr>
                ) : (
                  data.map((row) => (
                    <tr key={row.id || Math.random()} className="hover:bg-brand-50/50 transition-colors group">
                      {columns.map((column) => (
                        <td key={`${row.id}-${column.key}`} className="whitespace-nowrap px-6 py-4 text-sm font-medium text-surface-900 group-hover:text-brand-900 transition-colors">
                          {row[column.key]}
                        </td>
                      ))}
                      {(onEdit || onDelete) && (
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-right flex justify-end gap-2">
                          {onEdit && (
                            <button
                              onClick={() => onEdit(row)}
                              className="p-2 text-surface-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all"
                              title="Edit Record"
                            >
                              <FileEdit size={18} />
                            </button>
                          )}
                          {onDelete && (
                            <button
                              onClick={() => onDelete(row)}
                              className="p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete Record"
                            >
                              <Trash2 size={18} />
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            
            <div className="bg-surface-50 px-6 py-4 border-t border-surface-200 flex items-center justify-between">
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-surface-600">
                    Showing <span className="font-bold text-surface-900">{data?.length > 0 ? 1 : 0}</span> to <span className="font-bold text-surface-900">{data?.length || 0}</span> of <span className="font-bold text-surface-900">{data?.length || 0}</span> Results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex shadow-sm -space-x-px rounded-xl overflow-hidden" aria-label="Pagination">
                    <button className="relative inline-flex items-center px-3 py-2 border border-surface-200 bg-white text-sm font-medium text-surface-500 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                      <span className="sr-only">Previous</span>
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button className="relative inline-flex items-center px-3 py-2 border border-surface-200 bg-white text-sm font-medium text-surface-500 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                      <span className="sr-only">Next</span>
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
