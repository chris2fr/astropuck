import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function AsciiDocBox({ value, onChange }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const updateValue = (next: string) => {
    onChange(next);
  };

  const wrapSelection = (prefix: string, suffix = prefix) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selected = value.slice(start, end) || "text";
    const next = value.slice(0, start) + prefix + selected + suffix + value.slice(end);

    updateValue(next);
    requestAnimationFrame(() => {
      textarea.focus();
      const cursorStart = start + prefix.length;
      textarea.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  };

  const applyLinePrefix = (prefix: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selected = value.slice(start, end);
    const transformed = selected
      .split("\n")
      .map((line) => (line.trim() ? `${prefix}${line.trimStart()}` : line))
      .join("\n");

    const next = value.slice(0, start) + transformed + value.slice(end);
    updateValue(next);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + transformed.length);
    });
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div>
      <div style={{ marginBottom: "0.75rem", fontWeight: 600 }}>AsciiDocBox</div>
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <button type="button" onClick={() => wrapSelection("*")}>B</button>
        <button type="button" onClick={() => wrapSelection("_")}>I</button>
        <button type="button" onClick={() => wrapSelection("+")}>U</button>
        <button type="button" onClick={() => applyLinePrefix("== ")}>H2</button>
        <button type="button" onClick={() => applyLinePrefix("=== ")}>H3</button>
        <button type="button" onClick={() => applyLinePrefix("==== ")}>H4</button>
        <button type="button" onClick={() => applyLinePrefix("* ")}>• List</button>
        <button type="button" onClick={() => applyLinePrefix("1. ")}>1. List</button>
        <button type="button" onClick={() => setShowHelp(!showHelp)}>?</button>
      </div>
      {showHelp && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "6px",
            background: "#f9f9f9",
            fontSize: "0.9rem",
          }}
        >
          <h4 style={{ marginTop: 0 }}>AsciiDoc Help</h4>
          <ul style={{ margin: 0, paddingLeft: "1.5rem" }}>
            <li><code>*text*</code> - Bold</li>
            <li><code>_text_</code> - Italic</li>
            <li><code>+text+</code> - Underline</li>
            <li><code>= Title</code> - Heading 1</li>
            <li><code>== Title</code> - Heading 2</li>
            <li><code>=== Title</code> - Heading 3</li>
            <li><code>==== Title</code> - Heading 4</li>
            <li><code>* Item</code> - Bullet list</li>
            <li><code>1. Item</code> - Numbered list</li>
            <li>Blank lines separate paragraphs</li>
          </ul>
        </div>
      )}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(event) => updateValue(event.target.value)}
        spellCheck={false}
        style={{
          width: "100%",
          minHeight: "240px",
          resize: "vertical",
          border: "1px solid #ccc",
          borderRadius: "6px",
          padding: "1rem",
          outline: "none",
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
          background: "#fff",
          direction: "ltr",
        }}
      />
    </div>
  );
}