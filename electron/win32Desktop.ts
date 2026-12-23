import { BrowserWindow } from "electron";

interface Win32Bindings {
  findWindowW: (lpClassName: string | null, lpWindowName: string | null) => bigint;
  getWindowLongPtrW: (hwnd: bigint, nIndex: number) => bigint;
  setWindowLongPtrW: (hwnd: bigint, nIndex: number, dwNewLong: bigint) => bigint;
  setWindowPos: (
    hwnd: bigint,
    hwndInsertAfter: bigint,
    x: number,
    y: number,
    cx: number,
    cy: number,
    uFlags: number
  ) => number;
  dwmSetWindowAttribute: (
    hwnd: bigint,
    dwAttribute: number,
    pvAttribute: Buffer,
    cbAttribute: number
  ) => number;
}

let bindings: Win32Bindings | null = null;

function loadWin32(): Win32Bindings | null {
  if (process.platform !== "win32") return null;
  if (bindings) return bindings;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const koffi = require("koffi");
    const user32 = koffi.load("user32.dll");
    const dwmapi = koffi.load("dwmapi.dll");

    bindings = {
      findWindowW: user32.func("uint64 __stdcall FindWindowW(str16 lpClassName, str16 lpWindowName)"),
      getWindowLongPtrW: user32.func("int64 __stdcall GetWindowLongPtrW(uint64 hWnd, int nIndex)"),
      setWindowLongPtrW: user32.func(
        "int64 __stdcall SetWindowLongPtrW(uint64 hWnd, int nIndex, int64 dwNewLong)"
      ),
      setWindowPos: user32.func(
        "int __stdcall SetWindowPos(uint64 hWnd, int64 hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags)"
      ),
      dwmSetWindowAttribute: dwmapi.func(
        "long __stdcall DwmSetWindowAttribute(uint64 hwnd, uint32 dwAttribute, void *pvAttribute, uint32 cbAttribute)"
      ),
    };
    return bindings;
  } catch (err) {
    console.warn("Win32 koffi bindings unavailable:", err);
    return null;
  }
}

function hwndToUint64(win: BrowserWindow): bigint {
  const buf = win.getNativeWindowHandle();
  if (buf.length >= 8) {
    return buf.readBigUInt64LE(0);
  }
  return BigInt(buf.readUInt32LE(0));
}

export function applyRoundedCorners(win: BrowserWindow): void {
  const api = loadWin32();
  if (!api) return;

  try {
    const hwnd = hwndToUint64(win);
    // DWMWA_WINDOW_CORNER_PREFERENCE = 33, DWMWCP_ROUND = 2
    const pref = Buffer.alloc(4);
    pref.writeUInt32LE(2, 0);
    api.dwmSetWindowAttribute(hwnd, 33, pref, 4);
  } catch (err) {
    console.warn("Failed to set rounded corners:", err);
  }
}

/**
 * Pins widget windows to the Windows desktop layer:
 * 1. Applies WS_EX_TOOLWINDOW and removes WS_EX_APPWINDOW (hidden from Alt+Tab & taskbar)
 * 2. Sets GWLP_HWNDPARENT to Progman so Win+D does not minimize the widgets
 * 3. Sends to HWND_BOTTOM without activating
 */
export function pinWidgetToDesktop(win: BrowserWindow): void {
  applyRoundedCorners(win);
  const api = loadWin32();
  if (!api) return;

  try {
    const hwnd = hwndToUint64(win);
    const GWL_EXSTYLE = -20;
    const GWLP_HWNDPARENT = -8;
    const WS_EX_TOOLWINDOW = 0x00000080n;
    const WS_EX_APPWINDOW = 0x00040000n;
    const HWND_BOTTOM = 1n;
    const SWP_NOSIZE = 0x0001;
    const SWP_NOMOVE = 0x0002;
    const SWP_NOACTIVATE = 0x0010;

    const exStyle = BigInt(api.getWindowLongPtrW(hwnd, GWL_EXSTYLE));
    const newStyle = (exStyle | WS_EX_TOOLWINDOW) & ~WS_EX_APPWINDOW;
    api.setWindowLongPtrW(hwnd, GWL_EXSTYLE, newStyle);

    const progman = BigInt(api.findWindowW("Progman", null));
    if (progman !== 0n) {
      api.setWindowLongPtrW(hwnd, GWLP_HWNDPARENT, progman);
    }

    api.setWindowPos(hwnd, HWND_BOTTOM, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
  } catch (err) {
    console.warn("Failed to pin widget to desktop:", err);
  }
}
