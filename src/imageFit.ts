/** Offset from centre, as a fraction of the cell's size so it holds at any size */
export interface Position {
  x: number
  y: number
}

/** Size, in cells, at which an image of this aspect ratio (w / h) just covers a square cell */
export function coverSize(aspect: number): { width: number; height: number } {
  return { width: Math.max(1, aspect), height: Math.max(1, 1 / aspect) }
}

/** Limits the offset so the image always fills the cell, with no empty edges */
export function clampPosition(position: Position, zoom: number, aspect: number): Position {
  const { width, height } = coverSize(aspect)
  const maxX = (width * zoom - 1) / 2
  const maxY = (height * zoom - 1) / 2
  return {
    x: Math.min(maxX, Math.max(-maxX, position.x)),
    y: Math.min(maxY, Math.max(-maxY, position.y)),
  }
}
