:root {
  --ink: #0B0F14;
  --panel: #131A22;
  --bubble-bot: #1A2330;
  --bubble-user: #1F4D47;
  --line: #263140;
  --text: #E8EDF2;
  --muted: #6C7A8A;
  --teal: #2FB8AC;
  --amber: #F5A623;
  --red: #E5566D;
}

* { box-sizing: border-box; }
html, body { height: 100%; margin: 0; }

body {
  background: var(--ink);
  color: var(--text);
  font-family: "IBM Plex Sans", Arial, sans-serif;
  display: flex;
  flex-direction: column;
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--panel);
  position: sticky;
  top: 0;
  z-index: 5;
}

.topbar-left { display: flex; align-items: center; gap: 10px; }

.logo {
  height: 30px;
  width: 30px;
  object-fit: contain;
  border-radius: 6px;
  background: #B9C4D0;
  padding: 3px;
}

.app-name {
  font-family: "Space Grotesk", Arial, sans-serif;
  font-weight: 600;
  font-size: 17px;
}

.accent { color: var(--teal); font-weight: 500; }

.settings-panel {
  max-width: 720px;
  margin: 0 auto;
  width: 100%;
  padding: 14px 18px;
  background: var(--panel);
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-panel.hidden { display: none; }

.settings-panel label {
  font-size: 13px;
  color: var(--muted);
}

#api-key-input {
  background: var(--ink);
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--text);
  padding: 10px 12px;
  font-size: 14px;
  font-family: monospace;
}

.settings-note {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.mono { font-family: monospace; }

.save-btn {
  align-self: flex-start;
  background: var(--teal);
  color: #06211E;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.chat-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: 720px;
  width: 100%;
  margin: 0 auto;
  padding: 0 14px;
  min-height: 0;
}

.chat {
  flex: 1;
  overflow-y: auto;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.msg { display: flex; }
.msg.user { justify-content: flex-end; }
.msg.bot { justify-content: flex-start; }

.bubble {
  max-width: 82%;
  padding: 12px 15px;
  border-radius: 14px;
  line-height: 1.5;
  font-size: 15px;
  white-space: pre-wrap;
}

.msg.bot .bubble {
  background: var(--bubble-bot);
  border: 1px solid var(--line);
  border-bottom-left-radius: 4px;
}

.msg.user .bubble {
  background: var(--bubble-user);
  border-bottom-right-radius: 4px;
}

.msg-image {
  max-width: 220px;
  border-radius: 10px;
  display: block;
  margin-bottom: 8px;
  border: 1px solid var(--line);
}

.msg.thinking .bubble { color: var(--muted); font-style: italic; }
.msg.error .bubble { border-color: var(--red); color: var(--red); }

.preview-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  margin-bottom: 8px;
}

.preview-row.hidden { display: none; }

.preview-row img {
  height: 44px;
  width: 44px;
  object-fit: cover;
  border-radius: 6px;
}

#remove-preview {
  margin-left: auto;
  background: transparent;
  border: none;
  color: var(--muted);
  font-size: 16px;
  cursor: pointer;
  padding: 4px 8px;
}

.composer {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 12px;
  padding: 6px 6px 6px 4px;
  margin-bottom: 16px;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  flex-shrink: 0;
  background: transparent;
  border: none;
  color: var(--text);
}

.icon-btn:hover { background: var(--bubble-bot); }

#text-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-family: "IBM Plex Sans", Arial, sans-serif;
  font-size: 15px;
  padding: 10px 4px;
}

#text-input::placeholder { color: var(--muted); }

.send-btn {
  background: var(--teal);
  color: #06211E;
  border: none;
  border-radius: 8px;
  padding: 0 18px;
  height: 40px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  flex-shrink: 0;
}

.send-btn:disabled { opacity: 0.5; cursor: default; }
.send-btn:focus-visible, #text-input:focus-visible, .icon-btn:focus-visible, #api-key-input:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 2px;
}
