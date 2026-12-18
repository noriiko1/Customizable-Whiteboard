import { useEffect, useRef, useState } from "react";
import "./MobileToolbar.css";
import type { Tool, Pattern } from "./Whiteboard";

type ShapeTool = "line" | "square" | "circle";

const SHAPE_ICONS: Record<ShapeTool, string> = {
  line: "📏",
  square: "▭",
  circle: "◯",
};

type MobileToolbarProps = {
  tool: Tool;
  setTool: (tool: Tool) => void;
  palette: string[];
  color: string;
  setColor: (color: string) => void;
  size: number;
  setSize: (size: number) => void;
  canUndo: boolean;
  onUndo: () => void;
  onClear: () => void;
  onInsertImageClick: () => void;
  pattern: Pattern;
  setPattern: (pattern: Pattern) => void;
  onOpenSettings: () => void;
  onOpenPalettes: () => void;
};

export function MobileToolbar({
  tool,
  setTool,
  palette,
  color,
  setColor,
  size,
  setSize,
  canUndo,
  onUndo,
  onClear,
  onInsertImageClick,
  pattern,
  setPattern,
  onOpenSettings,
  onOpenPalettes,
}: MobileToolbarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [shapesOpen, setShapesOpen] = useState(false);
  const [lastShape, setLastShape] = useState<ShapeTool>("line");
  const [hint, setHint] = useState<string | null>(null);
  const hintTimeoutRef = useRef<number | null>(null);

  const isShape = tool === "line" || tool === "square" || tool === "circle";

  useEffect(() => {
    if (isShape) setLastShape(tool as ShapeTool);
  }, [tool, isShape]);

  useEffect(() => {
    if (hintTimeoutRef.current) window.clearTimeout(hintTimeoutRef.current);

    if (tool === "fill") {
      setHint("Tap an enclosed area to fill it");
    } else if (tool === "lasso") {
      setHint("Drag to loop shapes, then drag inside to move them");
    } else {
      setHint(null);
      return;
    }

    hintTimeoutRef.current = window.setTimeout(() => setHint(null), 2500);
    return () => {
      if (hintTimeoutRef.current) window.clearTimeout(hintTimeoutRef.current);
    };
  }, [tool]);

  return (
    <>
      {hint && <div className="mobile-hint-pill">{hint}</div>}

      {shapesOpen && (
        <div className="mobile-shapes-popover">
          {(["line", "square", "circle"] as ShapeTool[]).map((s) => (
            <button
              key={s}
              className={tool === s ? "mobile-icon-btn active" : "mobile-icon-btn"}
              onClick={() => {
                setTool(s);
                setShapesOpen(false);
              }}
              aria-label={s === "square" ? "Rectangle" : s}
              title={s === "square" ? "Rectangle" : s}
            >
              {SHAPE_ICONS[s]}
            </button>
          ))}
        </div>
      )}

      <div className="mobile-toolbar">
        <button
          className={tool === "draw" ? "mobile-icon-btn active" : "mobile-icon-btn"}
          onClick={() => setTool("draw")}
          aria-label="Pen"
        >
          ✏️
        </button>
        <button
          className={tool === "erase" ? "mobile-icon-btn active" : "mobile-icon-btn"}
          onClick={() => setTool("erase")}
          aria-label="Eraser"
        >
          🧽
        </button>
        <button
          className={isShape ? "mobile-icon-btn active" : "mobile-icon-btn"}
          onClick={() => setShapesOpen((v) => !v)}
          aria-label="Shapes"
        >
          {SHAPE_ICONS[lastShape]}
        </button>
        <button
          className={tool === "lasso" ? "mobile-icon-btn active" : "mobile-icon-btn"}
          onClick={() => setTool("lasso")}
          aria-label="Lasso"
        >
          ➰
        </button>
        <button
          className={tool === "fill" ? "mobile-icon-btn active" : "mobile-icon-btn"}
          onClick={() => setTool("fill")}
          aria-label="Fill"
        >
          🪣
        </button>
        <button className="mobile-icon-btn" onClick={onUndo} disabled={!canUndo} aria-label="Undo">
          ↩️
        </button>
        <button
          className="mobile-color-btn"
          style={{ background: color }}
          onClick={() => setMoreOpen(true)}
          aria-label="Color and more"
        />
        <button className="mobile-icon-btn" onClick={() => setMoreOpen(true)} aria-label="More">
          ⋯
        </button>
      </div>

      {moreOpen && (
        <div className="mobile-sheet-backdrop" onClick={() => setMoreOpen(false)}>
          <div className="mobile-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-sheet-header">
              <h2>More</h2>
              <button className="mobile-sheet-close" onClick={() => setMoreOpen(false)} aria-label="Close">
                ✕
              </button>
            </div>

            <div className="mobile-sheet-section">
              <div className="mobile-swatch-row">
                {palette.map((c, i) => (
                  <button
                    key={i}
                    className={color === c && tool !== "erase" ? "mobile-swatch active" : "mobile-swatch"}
                    style={{ background: c }}
                    onClick={() => {
                      setColor(c);
                      if (tool === "erase") setTool("draw");
                    }}
                    aria-label={`Color ${c}`}
                  />
                ))}
              </div>
            </div>

            <div className="mobile-sheet-section">
              <label className="mobile-sheet-label">
                Size
                <input
                  type="range"
                  min={1}
                  max={24}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="mobile-sheet-section mobile-sheet-row">
              <button
                className="mobile-sheet-action"
                onClick={() => {
                  setMoreOpen(false);
                  onInsertImageClick();
                }}
              >
                🖼️ Insert image
              </button>
              <button
                className="mobile-sheet-action"
                onClick={() => {
                  if (window.confirm("Clear the whole board?")) {
                    setMoreOpen(false);
                    onClear();
                  }
                }}
              >
                🗑️ Clear
              </button>
            </div>

            <div className="mobile-sheet-section">
              <label className="mobile-sheet-label">
                Pattern
                <select value={pattern} onChange={(e) => setPattern(e.target.value as Pattern)}>
                  <option value="blank">Blank</option>
                  <option value="grid">Grid</option>
                </select>
              </label>
            </div>

            <div className="mobile-sheet-section mobile-sheet-row">
              <button
                className="mobile-sheet-action"
                onClick={() => {
                  setMoreOpen(false);
                  onOpenPalettes();
                }}
              >
                🎨 Palettes
              </button>
              <button
                className="mobile-sheet-action"
                onClick={() => {
                  setMoreOpen(false);
                  onOpenSettings();
                }}
              >
                ⚙️ Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
