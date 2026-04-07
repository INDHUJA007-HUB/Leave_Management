import { useMemo, useState } from 'react'

function ShapeGrid({
  speed = 0.5,
  squareSize = 48,
  direction = 'diagonal',
  borderColor = 'rgba(255, 255, 255, 0.05)',
  hoverFillColor = 'rgba(255, 140, 0, 0.1)',
  shape = 'square',
  hoverTrailAmount = 0,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const config = useMemo(() => {
    const columns = 18
    const rows = 18
    const items = Array.from({ length: columns * rows }, (_, index) => {
      const row = Math.floor(index / columns)
      const col = index % columns
      const diagonalOffset = direction === 'diagonal' ? (row + col) * 0.04 : row * 0.05

      return {
        index,
        delay: diagonalOffset / Math.max(speed, 0.15),
      }
    })

    return { columns, items }
  }, [direction, speed])

  return (
    <div
      className={`shape-grid shape-${shape}`}
      style={{
        '--grid-size': `${squareSize}px`,
        '--grid-columns': config.columns,
        '--grid-border': borderColor,
        '--grid-fill': hoverFillColor,
      }}
    >
      {config.items.map((item) => (
        <span
          key={item.index}
          className={hoveredIndex === item.index ? 'shape-cell active' : 'shape-cell'}
          style={{
            animationDelay: `${item.delay}s`,
            transition: hoveredIndex === item.index ? 'none' : 'background 0.5s ease',
          }}
          onMouseEnter={() => setHoveredIndex(item.index)}
          onMouseLeave={() => setHoveredIndex(null)}
        />
      ))}
    </div>
  )
}

export default ShapeGrid
