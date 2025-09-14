"use client";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useSlideStore } from "@/store/use-slide-store";
import { Fragment, useEffect, useState } from "react";

interface TableComponentProps {
  content: string[][];
  onChange: (newContent: string[][]) => void;
  isPreview?: boolean;
  isEditable?: boolean;
  initialRowSize?: number;
  initialColSize?: number;
}

export default function TableComponent({
  content,
  onChange,
  initialColSize,
  initialRowSize,
  isEditable,
  isPreview,
}: TableComponentProps) {
  const { currentTheme } = useSlideStore();
  const [colSizes, setColSizes] = useState<number[]>([]);
  const [rowSizes, setRowSizes] = useState<number[]>([]);
  const [tableData, setTableData] = useState<string[][]>(() => {
    if (content.length === 0 || content[0].length == 0) {
      return Array(initialRowSize).fill(Array(initialColSize)).fill("");
    }
    return content;
  });

  const handleResizeCol = (index: number, newSize: number) => {
    if (!isEditable) return;
    let newSizes = [...colSizes];
    newSizes[index] = newSize;
    setColSizes(newSizes);
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    if (!isEditable) return;
    const newData = tableData.map((row, rIndex) =>
      rIndex === rowIndex
        ? row.map((cell, cIndex) => (cIndex === colIndex ? value : cell))
        : row
    );
    setTableData(newData);
    onChange(newData);
  };

  useEffect(() => {
    setRowSizes(new Array(tableData.length).fill(100 / tableData.length));
    setColSizes(
      new Array(tableData?.[0]?.length ?? 0).fill(100 / tableData?.[0]?.length)
    );
  }, [tableData]);

  if (isPreview) {
    return (
      <div className="w-full overflow-x-auto text-xs">
        <table className="w-full">
          <thead>
            <tr>
              {tableData?.[0]?.map((cell, index) => (
                <th
                  key={`table-head-${index}`}
                  className="p-2 border"
                  style={{ width: `${colSizes[index]}%` }}
                >
                  {cell || "Type here"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData?.slice(1)?.map((row, rowIndex) => (
              <tr
                key={`table-body-${rowIndex}`}
                style={{ height: `${rowSizes[rowIndex + 1]}%` }}
              >
                {row.map((cell, cellIndex) => (
                  <td key={`table-cell-${cellIndex}`} className="p-2 border">
                    {cell || "Type here"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div
      className="relative size-full"
      style={{
        background:
          currentTheme.gradientBackground || currentTheme.backgroundColor,
        borderRadius: "8px",
      }}
    >
      <ResizablePanelGroup
        direction="vertical"
        className={`h-full w-full rounded-lg border ${
          initialColSize === 2
            ? "min-h-[100px]"
            : initialColSize === 3
            ? "min-h-[150px]"
            : initialColSize === 4
            ? "min-h-[200px]"
            : "min-h-[100px]"
        }`}
        onLayout={(sizes) => setRowSizes(sizes)}
      >
        {tableData?.map((row, rowIndex) => (
          <Fragment key={rowIndex}>
            {rowIndex > 0 && <ResizableHandle />}
            <ResizablePanelGroup
              direction="horizontal"
              className="size-full"
              onLayout={(sizes) => setColSizes(sizes)}
            >
              {row.map((cell, collIndex) => (
                <Fragment key={collIndex}>
                  {collIndex > 0 && <ResizableHandle />}
                  <ResizablePanel
                    defaultSize={colSizes[collIndex]}
                    onResize={(size) => handleResizeCol(collIndex, size)}
                    className="size-full min-h-9"
                  >
                    <div className="relative size-full min-h-3">
                      <input
                        value={cell}
                        onChange={(e) =>
                          updateCell(rowIndex, collIndex, e.target.value)
                        }
                        type="text"
                        className="size-full p-4 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                        style={{
                          color: currentTheme.fontColor,
                        }}
                        placeholder="Type here"
                        readOnly={!isEditable}
                      />
                    </div>
                  </ResizablePanel>
                </Fragment>
              ))}
            </ResizablePanelGroup>
          </Fragment>
        ))}
      </ResizablePanelGroup>
    </div>
  );
}
