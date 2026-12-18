import type { Tool, InputMode, Pattern } from "./Whiteboard";

type DesktopToolbarProps = {
  pattern: Pattern;
  setPattern: (pattern: Pattern) => void;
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
  inputMode: InputMode;
  setInputMode: (mode: InputMode) => void;
  onInsertImageClick: () => void;
  onOpenSettings: () => void;
  onOpenPalettes: () => void;
};

export function DesktopToolbar({
  pattern,
  setPattern,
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
  inputMode,
  setInputMode,
  onInsertImageClick,
  onOpenSettings,
  onOpenPalettes,
}: DesktopToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-cluster">
        <button className="settings-button" onClick={onOpenSettings} title="Settings" aria-label="Settings">
          <img src={`${import.meta.env.BASE_URL}setting-5-svgrepo-com.svg`} alt="Settings" />
        </button>

        <label className="size-label">
          Pattern
          <select className="pattern-select" value={pattern} onChange={(e) => setPattern(e.target.value as Pattern)}>
            <option value="blank">Blank</option>
            <option value="grid">Grid</option>
          </select>
        </label>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        <button
          className={tool === "draw" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("draw")}
          title="Pen"
          aria-label="Pen"
        >
          ✏️
        </button>
        <button
          className={tool === "erase" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("erase")}
          title="Eraser"
          aria-label="Eraser"
        >
          🧽
        </button>
        <button
          className={tool === "line" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("line")}
          title="Line"
          aria-label="Line"
        >
          📏
        </button>
        <button
          className={tool === "square" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("square")}
          title="Rectangle"
          aria-label="Rectangle"
        >
          ▭
        </button>
        <button
          className={tool === "circle" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("circle")}
          title="Circle"
          aria-label="Circle"
        >
          ◯
        </button>
        <button
          className={tool === "lasso" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("lasso")}
          title="Lasso"
          aria-label="Lasso"
        >
          ➰
        </button>
        <button
          className={tool === "fill" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setTool("fill")}
          title="Fill"
          aria-label="Fill"
        >
          🪣
        </button>
        <button className="tool icon-btn" onClick={onInsertImageClick} title="Insert image" aria-label="Insert image">
          🖼️
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        {palette.map((c, i) => (
          <button
            key={i}
            className={color === c && tool !== "erase" ? "swatch active" : "swatch"}
            style={{ background: c }}
            onClick={() => {
              setColor(c);
              if (tool === "erase") setTool("draw");
            }}
            title={c}
            aria-label={`Color ${c}`}
          />
        ))}
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        <label className="size-label">
          Size
          <input type="range" min={1} max={24} value={size} onChange={(e) => setSize(Number(e.target.value))} />
        </label>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        <button className="tool" onClick={onUndo} disabled={!canUndo} title="Undo" aria-label="Undo">
          Undo
        </button>
        <button className="tool" onClick={onClear} title="Clear" aria-label="Clear">
          Clear
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        <button
          className={inputMode === "keyboard" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setInputMode("keyboard")}
          title="Keyboard control (WASD + Enter)"
          aria-label="Keyboard control"
        >
          ⌨️
        </button>
        <button
          className={inputMode === "mouse" ? "tool icon-btn active" : "tool icon-btn"}
          onClick={() => setInputMode("mouse")}
          title="Mouse / freehand control"
          aria-label="Mouse control"
        >
          🖱️
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-cluster">
        <button className="tool palettes-button" onClick={onOpenPalettes} title="Palettes" aria-label="Palettes">
          Palettes
        </button>
      </div>
    </div>
  );
}
