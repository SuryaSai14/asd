import React, { useState, useEffect, useRef } from 'react';
import './Terminal.css';
import ProfileCard from './ProfileCard';
import { commands } from '../data/mock';

const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    // Initial welcome message
    setHistory([{
      command: 'welcome',
      output: commands.welcome()
    }]);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (!trimmedCmd) {
      setHistory([...history, { command: '', output: '' }]);
      return;
    }

    setCommandHistory([...commandHistory, cmd]);
    setHistoryIndex(-1);

    let output = '';
    
    if (trimmedCmd === 'clear') {
      setHistory([]);
      return;
    }

    if (commands[trimmedCmd]) {
      output = commands[trimmedCmd]();
    } else {
      output = `Command not found: ${trimmedCmd}. Type 'help' to see available commands.`;
    }

    setHistory([...history, { command: cmd, output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  const handleNavClick = (cmd) => {
    handleCommand(cmd);
    setInput('');
  };

  return (
    <div className="terminal-container">
      <header className="terminal-header">
        <div className="header-left">
          <div className="header-title">Mark Gatere</div>
          <div className="header-subtitle">Software Engineer</div>
        </div>
        <nav className="terminal-nav">
          <span onClick={() => handleNavClick('help')}>help</span>
          <span>|</span>
          <span onClick={() => handleNavClick('about')}>about</span>
          <span>|</span>
          <span onClick={() => handleNavClick('projects')}>projects</span>
          <span>|</span>
          <span onClick={() => handleNavClick('skills')}>skills</span>
          <span>|</span>
          <span onClick={() => handleNavClick('experience')}>experience</span>
          <span>|</span>
          <span onClick={() => handleNavClick('contact')}>contact</span>
          <span>|</span>
          <span onClick={() => handleNavClick('education')}>education</span>
          <span>|</span>
          <span onClick={() => handleNavClick('certifications')}>certifications</span>
          <span>|</span>
          <span onClick={() => handleNavClick('leadership')}>leadership</span>
          <span>|</span>
          <span onClick={() => handleNavClick('sudo')}>sudo</span>
          <span>|</span>
          <span onClick={() => handleNavClick('clear')}>clear</span>
        </nav>
      </header>

      <div className="terminal-main">
        <div className="terminal-left">
          <ProfileCard />
        </div>

        <div className="terminal-right">
          <div className="terminal-output" ref={terminalRef}>
            {history.map((item, index) => (
              <div key={index} className="terminal-line">
                {item.command && (
                  <div className="command-line">
                    <span className="prompt">gatere@portfolio:~$</span>
                    <span className="command-text">{item.command}</span>
                  </div>
                )}
                {item.output && (
                  <div className="output-text" dangerouslySetInnerHTML={{ __html: item.output }} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="terminal-input-container">
            <span className="prompt">gatere@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="terminal-input"
              autoFocus
              spellCheck="false"
            />
            <span className="cursor"></span>
          </form>
        </div>
      </div>

      <footer className="terminal-footer">
        <span>gatere@portfolio:~$</span>
        <span className="footer-time">{new Date().toLocaleString()}</span>
      </footer>
    </div>
  );
};

export default Terminal;