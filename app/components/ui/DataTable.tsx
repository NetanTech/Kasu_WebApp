import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DataTableColumn<T> = {
  /** Unique id, also used to read the raw value when no `render` is given. */
  key: string;
  header: ReactNode;
  /** Any CSS grid track size, e.g. `88px` or `minmax(140px, 1fr)`. */
  width?: string;
  align?: "left" | "right" | "center";
  render?: (row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string;
};

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  ariaLabel: string;
  /** Forces horizontal scrolling on narrow screens. */
  minWidth?: number;
  /** Tailwind gap class between rows. */
  rowGap?: string;
  headerClassName?: string;
  /** Optional classes for each body row, e.g. hover, selection, or completed states. */
  getRowClassName?: (row: T) => string;
  footer?: ReactNode;
  className?: string;
}

const ALIGNMENT = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
} as const;

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  ariaLabel,
  minWidth,
  rowGap = "gap-6",
  headerClassName,
  getRowClassName,
  footer,
  className,
}: DataTableProps<T>) {
  const gridStyle: CSSProperties = {
    gridTemplateColumns: columns
      .map((column) => column.width ?? "minmax(0, 1fr)")
      .join(" "),
  };
  const tableStyle: CSSProperties | undefined = minWidth
    ? { minWidth: `${minWidth}px` }
    : undefined;

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <div className="w-full overflow-x-auto">
        <div
          role="table"
          aria-label={ariaLabel}
          className="w-full"
          style={tableStyle}
        >
          <div role="rowgroup">
            <div
              role="row"
              className={cn(
                "grid rounded-lg bg-[#F9F9F9]",
                headerClassName,
              )}
              style={gridStyle}
            >
              {columns.map((column) => (
                <div
                  role="columnheader"
                  key={column.key}
                  className={cn(
                    "body-xsmall-medium min-w-0 px-3 py-2.5 text-grey-300 sm:px-6",
                    ALIGNMENT[column.align ?? "left"],
                    column.headerClassName,
                  )}
                >
                  {column.header}
                </div>
              ))}
            </div>
          </div>

          <div role="rowgroup" className={cn("flex flex-col pt-3", rowGap)}>
            {rows.map((row) => (
              <div
                role="row"
                key={getRowKey(row)}
                className={cn("grid", getRowClassName?.(row))}
                style={gridStyle}
              >
                {columns.map((column) => {
                  const value = (row as Record<string, unknown>)[column.key];
                  return (
                    <div
                      role="cell"
                      key={column.key}
                      className={cn(
                        "body-xsmall-regular min-w-0 px-3 text-black sm:px-6",
                        ALIGNMENT[column.align ?? "left"],
                        column.cellClassName,
                      )}
                    >
                      {column.render
                        ? column.render(row)
                        : (value as ReactNode)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      {footer}
    </div>
  );
}

export default DataTable;
