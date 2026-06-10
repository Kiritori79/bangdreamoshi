/** 根据已选人数计算宫格列数、行数 */
export function getMemberGridLayout(count: number): { cols: number; rows: number } {
  if (count <= 1) return { cols: 1, rows: 1 }
  if (count === 2) return { cols: 2, rows: 1 }
  if (count <= 4) return { cols: 2, rows: 2 }
  return { cols: 3, rows: 2 }
}
