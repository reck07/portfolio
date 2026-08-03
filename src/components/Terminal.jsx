import { useEffect, useState } from 'react';

const lines = [
  { prompt: 'whoami', output: 'Abdul Haseeb Sagri' },
  { prompt: 'python --profile', output: 'Python Developer · AI/ML Builder' },
  { prompt: 'ls projects/', output: 'smart-farming · kitab · data-entry-agent · nse-stocks' },
  { prompt: 'status', output: 'Open to work — full stack & AI/ML' },
];

function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex];
    const target = `${line.prompt}${line.output}`;

    if (typing) {
      if (charIndex < target.length) {
        const t = setTimeout(() => setCharIndex((c) => c + 1), 28);
        return () => clearTimeout(t);
      }
      const pause = setTimeout(() => setTyping(false), 650);
      return () => clearTimeout(pause);
    }

    const next = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
      setTyping(true);
    }, 260);
    return () => clearTimeout(next);
  }, [lineIndex, charIndex, typing]);

  const currentLine = lines[lineIndex];
  const promptLength = currentLine ? currentLine.prompt.length : 0;
  const displayPrompt = currentLine ? currentLine.prompt : '';
  const displayOutput = currentLine ? currentLine.output.slice(0, charIndex - promptLength) : '';
  const cursorVisible = lineIndex < lines.length;

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="terminal-dot red"></span>
        <span className="terminal-dot yellow"></span>
        <span className="terminal-dot green"></span>
        <span className="terminal-title">~/portfolio</span>
      </div>
      <div className="terminal-body">
        {lines.slice(0, lineIndex).map((line, i) => (
          <div className="terminal-line" key={i}>
            <span className="terminal-prompt">$ {line.prompt}</span>
            <span className="terminal-output">{line.output}</span>
          </div>
        ))}
        {currentLine && (
          <div className="terminal-line">
            <span className="terminal-prompt">$ {displayPrompt}</span>
            <span className="terminal-output">{displayOutput}</span>
            {cursorVisible && <span className="terminal-cursor">▍</span>}
          </div>
        )}
      </div>
    </div>
  );
}

export default Terminal;
