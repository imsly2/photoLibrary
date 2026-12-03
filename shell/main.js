// Library's own window.
//
// The Python server (launch.ps1 starts it) does all the work and serves the
// page. This file only gives that page a real program window: its own icon
// and taskbar entry, no tabs or address bar, the window size remembered, and
// Electron's built-in Chromium, which plays iPhone HEVC video with the
// graphics card on any Windows PC without a Store add-on.
//
// Started as:  electron.exe <this folder> --library-url=http://127.0.0.1:8765/
"use strict";

const { app, BrowserWindow, Menu, shell, screen } = require("electron");
const fs = require("fs");
const path = require("path");

const URL_FLAG = "--library-url=";

function urlFromArgs(argv) {
  const hit = (argv || []).find(function (arg) {
    return typeof arg === "string" && arg.startsWith(URL_FLAG);
  });
  if (!hit) {
    return "";
  }
  try {
    const parsed = new URL(hit.slice(URL_FLAG.length));
    if (parsed.protocol !== "http:" || !["127.0.0.1", "localhost", "[::1]"].includes(parsed.hostname)) {
      return "";
    }
    return parsed.toString();
  } catch (err) {
    return "";
  }
}

const startUrl = urlFromArgs(process.argv);
if (!startUrl) {
  app.quit();
}

// One Library window. Library.bat or Import iPhone started again reuses it.
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

let win = null;
let libraryOrigin = startUrl ? new URL(startUrl).origin : "";

const stateFile = function () {
  return path.join(app.getPath("userData"), "window.json");
};

function loadBounds() {
  try {
    const saved = JSON.parse(fs.readFileSync(stateFile(), "utf8"));
    const visible = screen.getAllDisplays().some(function (d) {
      const a = d.workArea;
      return saved.x < a.x + a.width && saved.x + saved.width > a.x && saved.y < a.y + a.height && saved.y + saved.height > a.y;
    });
    if (visible && saved.width >= 400 && saved.height >= 300) {
      return saved;
    }
  } catch (err) {}
  return null;
}

function saveBounds() {
  if (!win || win.isDestroyed()) {
    return;
  }
  try {
    const b = win.getNormalBounds();
    const state = { x: b.x, y: b.y, width: b.width, height: b.height, maximized: win.isMaximized() };
    fs.mkdirSync(path.dirname(stateFile()), { recursive: true });
    fs.writeFileSync(stateFile(), JSON.stringify(state));
  } catch (err) {}
}

function sameOrigin(url) {
  try {
    return new URL(url).origin === libraryOrigin;
  } catch (err) {
    return false;
  }
}

function openOutside(url) {
  if (/^https?:/i.test(url)) {
    shell.openExternal(url);
  }
}

function createWindow() {
  const saved = loadBounds();
  const icon = path.join(__dirname, "..", "library.ico");
  win = new BrowserWindow({
    x: saved ? saved.x : undefined,
    y: saved ? saved.y : undefined,
    width: saved ? saved.width : 1400,
    height: saved ? saved.height : 900,
    minWidth: 480,
    minHeight: 360,
    show: false,
    title: "Library",
    backgroundColor: "#111114",
    icon: fs.existsSync(icon) ? icon : undefined,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });
  if (saved && saved.maximized) {
    win.maximize();
  }
  win.once("ready-to-show", function () {
    win.show();
  });
  // Links to the web open in the normal browser; Library pages stay here.
  win.webContents.setWindowOpenHandler(function (details) {
    if (sameOrigin(details.url)) {
      return { action: "allow", overrideBrowserWindowOptions: { autoHideMenuBar: true, backgroundColor: "#111114" } };
    }
    openOutside(details.url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", function (event, url) {
    if (!sameOrigin(url)) {
      event.preventDefault();
      openOutside(url);
    }
  });
  // F11 full screen, F5 / Ctrl+R reload, Ctrl+Shift+I tools: what a browser
  // tab had, without a menu bar.
  win.webContents.on("before-input-event", function (event, input) {
    if (input.type !== "keyDown") {
      return;
    }
    if (input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    } else if (input.key === "F5" || (input.control && !input.shift && input.key.toLowerCase() === "r")) {
      win.webContents.reload();
      event.preventDefault();
    } else if (input.control && input.shift && input.key.toLowerCase() === "i") {
      win.webContents.toggleDevTools();
      event.preventDefault();
    }
  });
  win.on("close", saveBounds);
  win.on("closed", function () {
    win = null;
  });
  win.loadURL(startUrl);
}

app.on("second-instance", function (_event, argv) {
  const next = urlFromArgs(argv);
  if (!win) {
    return;
  }
  if (next) {
    const nextOrigin = new URL(next).origin;
    // A restarted server (new port) or Import iPhone (#import-iphone).
    if (nextOrigin !== libraryOrigin || next !== win.webContents.getURL()) {
      libraryOrigin = nextOrigin;
      win.loadURL(next);
    }
  }
  if (win.isMinimized()) {
    win.restore();
  }
  win.show();
  win.focus();
});

app.whenReady().then(function () {
  Menu.setApplicationMenu(null);
  if (startUrl) {
    createWindow();
  }
});

app.on("window-all-closed", function () {
  app.quit();
});
