'use client'

import { useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from '@/components/Icon'

interface PaginationConfig {
  page:         number
  pageSize:     number
  total:        number
  onPageChange: (page: number) => void
}

interface DataTableProps<T> {
  data:        T[]
  columns:     ColumnDef<T>[]
  isLoading?:  boolean
  onRowClick?: (row: T) => void
  pagination?: PaginationConfig
  emptyMessage?: string
}

function SkeletonRow({ cols }: { cols: number }): React.JSX.Element {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: '14px 16px' }}>
          <div
            className="shimmer"
            style={{
              height:     '13px',
              width:      i === 0 ? '60%' : i % 3 === 0 ? '35%' : '75%',
            }}
          />
        </td>
      ))}
    </tr>
  )
}

export function DataTable<T>({
  data,
  columns,
  isLoading,
  onRowClick,
  pagination,
  emptyMessage = 'No records found',
}: DataTableProps<T>): React.JSX.Element {
  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange:    setSorting,
    getCoreRowModel:    getCoreRowModel(),
    getSortedRowModel:  getSortedRowModel(),
    manualPagination:   !!pagination,
  })

  const rows = table.getRowModel().rows
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.pageSize) : 1
  const startItem  = pagination ? (pagination.page - 1) * pagination.pageSize + 1 : 1
  const endItem    = pagination
    ? Math.min(pagination.page * pagination.pageSize, pagination.total)
    : data.length

  return (
    <div style={{ border: '1px solid var(--color-line)' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '480px' }}>
          <thead
            style={{
              background:   'var(--color-surface)',
              borderBottom: '1px solid var(--color-line-hi)',
            }}
          >
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  const canSort = header.column.getCanSort()
                  const sorted  = header.column.getIsSorted()
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      style={{
                        padding:       '12px 16px',
                        textAlign:     'left',
                        fontFamily:    'var(--font-display)',
                        fontSize:      'var(--fs-label)',
                        fontWeight:    500,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color:         'var(--color-text-faint)',
                        cursor:        canSort ? 'pointer' : 'default',
                        whiteSpace:    'nowrap',
                        userSelect:    'none',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && (
                          <span style={{ opacity: sorted ? 1 : 0.25 }}>
                            <Icon
                              name={sorted === 'desc' ? 'sort-desc' : 'sort-asc'}
                              size={11}
                              className={sorted ? 'text-gold' : 'text-text-faint'}
                            />
                          </span>
                        )}
                      </span>
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>

          <tbody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <SkeletonRow key={i} cols={columns.length} />
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  style={{
                    padding:    '64px 16px',
                    textAlign:  'center',
                    fontFamily: 'var(--font-body)',
                    fontSize:   'var(--fs-body-sm)',
                    color:      'var(--color-text-faint)',
                  }}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              <AnimatePresence initial={false}>
                {rows.map(row => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                    style={{
                      borderBottom: '1px solid var(--color-line)',
                      cursor:       onRowClick ? 'pointer' : 'default',
                      transition:   'background 150ms ease',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = 'var(--color-surface)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent'
                    }}
                  >
                    {row.getVisibleCells().map(cell => (
                      <td
                        key={cell.id}
                        style={{
                          padding:    '13px 16px',
                          fontFamily: 'var(--font-body)',
                          fontSize:   'var(--fs-body-sm)',
                          color:      'var(--color-text)',
                          verticalAlign: 'middle',
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div
          style={{
            borderTop:      '1px solid var(--color-line)',
            padding:        '10px 16px',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            background:     'var(--color-surface)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize:   'var(--fs-body-sm)',
              color:      'var(--color-text-faint)',
            }}
          >
            Showing {startItem}–{endItem} of {pagination.total}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => pagination.onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="btn-ghost"
              style={{ padding: '4px 8px', fontSize: '11px', opacity: pagination.page <= 1 ? 0.4 : 1 }}
            >
              ← Prev
            </button>
            <span
              className="label"
              style={{ color: 'var(--color-text-mid)' }}
            >
              {pagination.page} / {totalPages}
            </span>
            <button
              onClick={() => pagination.onPageChange(pagination.page + 1)}
              disabled={pagination.page >= totalPages}
              className="btn-ghost"
              style={{ padding: '4px 8px', fontSize: '11px', opacity: pagination.page >= totalPages ? 0.4 : 1 }}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
