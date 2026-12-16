"""Scoped local Minecraft desktop mouse & UI companion (127.0.0.1:17492).

Safety guards:
- Bound strictly to 127.0.0.1.
- Refuses input actions unless a visible Minecraft* window is focused (or `focus: true` brings it forward).
- Dedicated panic-stop background listener exits immediately when F9 is pressed.
"""

import ctypes
from ctypes import wintypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
import sys
import threading
import time

HOST = "127.0.0.1"
PORT = 17492
VK_F9 = 0x78
VK_SHIFT = 0x10

user32 = ctypes.WinDLL("user32", use_last_error=True)
kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)

try:
    user32.SetProcessDPIAware()
except Exception:
    pass


class POINT(ctypes.Structure):
    _fields_ = [("x", wintypes.LONG), ("y", wintypes.LONG)]


class RECT(ctypes.Structure):
    _fields_ = [
        ("left", wintypes.LONG),
        ("top", wintypes.LONG),
        ("right", wintypes.LONG),
        ("bottom", wintypes.LONG),
    ]


class MOUSEINPUT(ctypes.Structure):
    _fields_ = [
        ("dx", wintypes.LONG),
        ("dy", wintypes.LONG),
        ("mouseData", wintypes.DWORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ctypes.c_size_t),
    ]


class KEYBDINPUT(ctypes.Structure):
    _fields_ = [
        ("wVk", wintypes.WORD),
        ("wScan", wintypes.WORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ctypes.c_size_t),
    ]


class HARDWAREINPUT(ctypes.Structure):
    _fields_ = [
        ("uMsg", wintypes.DWORD),
        ("wParamL", wintypes.WORD),
        ("wParamH", wintypes.WORD),
    ]


class _INPUT_UNION(ctypes.Union):
    _fields_ = [("mi", MOUSEINPUT), ("ki", KEYBDINPUT), ("hi", HARDWAREINPUT)]


class INPUT(ctypes.Structure):
    _fields_ = [("type", wintypes.DWORD), ("union", _INPUT_UNION)]


INPUT_MOUSE = 0
INPUT_KEYBOARD = 1
MOUSEEVENTF_LEFTDOWN = 0x0002
MOUSEEVENTF_LEFTUP = 0x0004
MOUSEEVENTF_RIGHTDOWN = 0x0008
MOUSEEVENTF_RIGHTUP = 0x0010
KEYEVENTF_KEYUP = 0x0002

KEY_CODES = {
    "escape": 0x1B,
    "esc": 0x1B,
    "enter": 0x0D,
    "return": 0x0D,
    "space": 0x20,
    "f1": 0x70,
    "f2": 0x71,
    "f3": 0x72,
    "f5": 0x74,
    "e": 0x45,
    "q": 0x51,
    "w": 0x57,
    "a": 0x41,
    "s": 0x53,
    "d": 0x44,
    "1": 0x31,
    "2": 0x32,
    "3": 0x33,
    "4": 0x34,
    "5": 0x35,
    "6": 0x36,
    "7": 0x37,
    "8": 0x38,
    "9": 0x39,
}


def _is_java_process(hwnd):
    PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
    pid = wintypes.DWORD(0)
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    if not pid.value:
        return False
    handle = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid.value)
    if not handle:
        return False
    try:
        buf_len = wintypes.DWORD(512)
        buf = ctypes.create_unicode_buffer(buf_len.value)
        if not kernel32.QueryFullProcessImageNameW(handle, 0, buf, ctypes.byref(buf_len)):
            return False
        exe_name = os.path.basename(buf.value[: buf_len.value]).lower()
        return exe_name in ("javaw.exe", "java.exe")
    finally:
        kernel32.CloseHandle(handle)


def find_minecraft_window():
    matches = []
    EnumWindowsProc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

    def callback(hwnd, _lparam):
        if not user32.IsWindowVisible(hwnd):
            return True
        length = user32.GetWindowTextLengthW(hwnd)
        if length <= 0:
            return True
        buf = ctypes.create_unicode_buffer(length + 1)
        user32.GetWindowTextW(hwnd, buf, length + 1)
        title = buf.value
        if "Minecraft" in title and _is_java_process(hwnd):
            matches.append((hwnd, title))
        return True

    user32.EnumWindows(EnumWindowsProc(callback), 0)
    if not matches:
        return None, None
    matches.sort(key=lambda item: (0 if item[1].startswith("Minecraft") else 1))
    return matches[0]


def get_client_rect_screen(hwnd):
    rect = RECT()
    if not user32.GetClientRect(hwnd, ctypes.byref(rect)):
        raise RuntimeError("GetClientRect failed")
    pt = POINT(0, 0)
    if not user32.ClientToScreen(hwnd, ctypes.byref(pt)):
        raise RuntimeError("ClientToScreen failed")
    return {
        "left": int(pt.x),
        "top": int(pt.y),
        "width": int(rect.right - rect.left),
        "height": int(rect.bottom - rect.top),
    }


def focus_window(hwnd):
    SW_RESTORE = 9
    if user32.IsIconic(hwnd):
        user32.ShowWindow(hwnd, SW_RESTORE)
    fg = user32.GetForegroundWindow()
    if fg == hwnd:
        return True
    fg_tid = user32.GetWindowThreadProcessId(fg, None) if fg else 0
    cur_tid = kernel32.GetCurrentThreadId()
    attached = False
    if fg_tid and fg_tid != cur_tid:
        attached = bool(user32.AttachThreadInput(cur_tid, fg_tid, True))
    try:
        user32.BringWindowToTop(hwnd)
        user32.SetForegroundWindow(hwnd)
    finally:
        if attached:
            user32.AttachThreadInput(cur_tid, fg_tid, False)
    time.sleep(0.08)
    return user32.GetForegroundWindow() == hwnd


def require_minecraft(auto_focus=False):
    hwnd, title = find_minecraft_window()
    if not hwnd:
        return None, None, "No visible Minecraft window found"
    if auto_focus and user32.GetForegroundWindow() != hwnd:
        focus_window(hwnd)
    if user32.GetForegroundWindow() != hwnd:
        return None, None, f"Minecraft window ({title}) is not focused (pass focus:true or click it)"
    return hwnd, title, None


def glide_cursor(target_x, target_y, duration_ms=350):
    cur = POINT()
    user32.GetCursorPos(ctypes.byref(cur))
    start_x, start_y = cur.x, cur.y
    steps = max(1, int((duration_ms / 1000.0) * 120))
    dt = (duration_ms / 1000.0) / steps if duration_ms > 0 else 0
    for i in range(1, steps + 1):
        t = i / steps
        eased = 0.5 - 0.5 * math.cos(math.pi * t)
        x = int(round(start_x + (target_x - start_x) * eased))
        y = int(round(start_y + (target_y - start_y) * eased))
        user32.SetCursorPos(x, y)
        if dt > 0:
            time.sleep(dt)
    user32.SetCursorPos(int(round(target_x)), int(round(target_y)))


def send_key_event(vk, up=False):
    inp = INPUT(type=INPUT_KEYBOARD)
    inp.union.ki = KEYBDINPUT(wVk=vk, wScan=0, dwFlags=(KEYEVENTF_KEYUP if up else 0), time=0, dwExtraInfo=0)
    user32.SendInput(1, ctypes.byref(inp), ctypes.sizeof(INPUT))


def tap_key(vk, hold_s=0.04):
    send_key_event(vk, up=False)
    time.sleep(hold_s)
    send_key_event(vk, up=True)


def send_mouse_click(button="left", shift=False):
    down_flag = MOUSEEVENTF_RIGHTDOWN if button == "right" else MOUSEEVENTF_LEFTDOWN
    up_flag = MOUSEEVENTF_RIGHTUP if button == "right" else MOUSEEVENTF_LEFTUP
    if shift:
        send_key_event(VK_SHIFT, up=False)
        time.sleep(0.03)
    try:
        down = INPUT(type=INPUT_MOUSE)
        down.union.mi = MOUSEINPUT(dx=0, dy=0, mouseData=0, dwFlags=down_flag, time=0, dwExtraInfo=0)
        up = INPUT(type=INPUT_MOUSE)
        up.union.mi = MOUSEINPUT(dx=0, dy=0, mouseData=0, dwFlags=up_flag, time=0, dwExtraInfo=0)
        user32.SendInput(1, ctypes.byref(down), ctypes.sizeof(INPUT))
        time.sleep(0.04)
        user32.SendInput(1, ctypes.byref(up), ctypes.sizeof(INPUT))
    finally:
        if shift:
            time.sleep(0.03)
            send_key_event(VK_SHIFT, up=True)


def auto_gui_scale(width, height):
    s = 1
    while s < 4 and width >= 320 * (s + 1) and height >= 240 * (s + 1):
        s += 1
    return s


def slot_to_screen(rect, section, row, col, container_rows=3, gui_scale=None):
    w, h = rect["width"], rect["height"]
    s = gui_scale if gui_scale else auto_gui_scale(w, h)
    scaled_w = math.ceil(w / s)
    scaled_h = math.ceil(h / s)
    bg_width = 176
    bg_height = 114 + container_rows * 18
    left_pos = (scaled_w - bg_width) // 2
    top_pos = (scaled_h - bg_height) // 2
    gx = left_pos + 8 + col * 18 + 8
    if section == "container":
        gy = top_pos + 18 + row * 18 + 8
    elif section == "inventory":
        gy = top_pos + 18 + container_rows * 18 + 14 + row * 18 + 8
    elif section == "hotbar":
        gy = top_pos + 18 + container_rows * 18 + 72 + 8
    else:
        raise ValueError(f"Unknown section: {section}")
    return rect["left"] + gx * s, rect["top"] + gy * s, s


class BridgeHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        sys.stdout.write(f"[mc-desktop-bridge] {format % args}\n")
        sys.stdout.flush()

    def send_json(self, code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def do_GET(self):
        if self.path != "/status":
            return self.send_json(404, {"error": "Not found"})
        hwnd, title = find_minecraft_window()
        fg = user32.GetForegroundWindow()
        rect = get_client_rect_screen(hwnd) if hwnd else None
        return self.send_json(
            200,
            {
                "ok": True,
                "pid": os.getpid(),
                "minecraftFound": bool(hwnd),
                "title": title,
                "focused": bool(hwnd and fg == hwnd),
                "clientRect": rect,
                "autoGuiScale": auto_gui_scale(rect["width"], rect["height"]) if rect else None,
            },
        )

    def do_POST(self):
        try:
            data = self.read_json()
        except Exception as exc:
            return self.send_json(400, {"error": f"Invalid JSON: {exc}"})

        if self.path == "/focus":
            hwnd, title = find_minecraft_window()
            if not hwnd:
                return self.send_json(409, {"error": "No visible Minecraft window found"})
            focused = focus_window(hwnd)
            return self.send_json(200, {"ok": True, "title": title, "focused": focused})

        auto_focus = bool(data.get("focus", False))
        hwnd, title, err = require_minecraft(auto_focus=auto_focus)
        if err:
            return self.send_json(409, {"error": err})

        rect = get_client_rect_screen(hwnd)

        if self.path == "/move":
            nx = float(data["nx"])
            ny = float(data["ny"])
            duration_ms = int(data.get("durationMs", 350))
            tx = rect["left"] + nx * rect["width"]
            ty = rect["top"] + ny * rect["height"]
            glide_cursor(tx, ty, duration_ms)
            return self.send_json(200, {"ok": True, "x": int(round(tx)), "y": int(round(ty))})

        if self.path == "/hover_slot":
            section = data.get("section", "container")
            row = int(data.get("row", 0))
            col = int(data.get("col", 0))
            container_rows = int(data.get("containerRows", 3))
            gui_scale = int(data["guiScale"]) if data.get("guiScale") else None
            duration_ms = int(data.get("durationMs", 350))
            click = data.get("click", "none")
            shift = bool(data.get("shift", False))
            tx, ty, used_scale = slot_to_screen(rect, section, row, col, container_rows, gui_scale)
            glide_cursor(tx, ty, duration_ms)
            if click in ("left", "right"):
                time.sleep(0.05)
                send_mouse_click(button=click, shift=shift)
            return self.send_json(
                200,
                {
                    "ok": True,
                    "x": int(round(tx)),
                    "y": int(round(ty)),
                    "guiScale": used_scale,
                    "section": section,
                    "row": row,
                    "col": col,
                    "click": click,
                },
            )

        if self.path == "/click":
            if "nx" in data and "ny" in data:
                tx = rect["left"] + float(data["nx"]) * rect["width"]
                ty = rect["top"] + float(data["ny"]) * rect["height"]
                glide_cursor(tx, ty, int(data.get("durationMs", 250)))
                time.sleep(0.04)
            button = data.get("button", "left")
            shift = bool(data.get("shift", False))
            send_mouse_click(button=button, shift=shift)
            return self.send_json(200, {"ok": True, "button": button, "shift": shift})

        if self.path == "/key":
            key = str(data.get("key", "")).lower()
            if key not in KEY_CODES:
                return self.send_json(400, {"error": f"Unsupported key: {key}"})
            tap_key(KEY_CODES[key])
            return self.send_json(200, {"ok": True, "key": key})

        if self.path == "/disconnect":
            focus_window(hwnd)
            tap_key(KEY_CODES["escape"])
            time.sleep(0.35)
            return self.send_json(
                200,
                {
                    "ok": True,
                    "note": "Pause menu opened; call mcpfabric click_widget('Disconnect') to finish disconnecting and save Flashback replay.",
                },
            )

        return self.send_json(404, {"error": "Not found"})


def panic_watch():
    while True:
        if user32.GetAsyncKeyState(VK_F9) & 0x8000:
            sys.stdout.write("\n[mc-desktop-bridge] F9 panic-stop pressed. Exiting.\n")
            sys.stdout.flush()
            os._exit(0)
        time.sleep(0.05)


def main():
    watcher = threading.Thread(target=panic_watch, daemon=True)
    watcher.start()
    server = ThreadingHTTPServer((HOST, PORT), BridgeHandler)
    print(f"[mc-desktop-bridge] Listening on http://{HOST}:{PORT} (press F9 anytime for panic-stop)")
    server.serve_forever()


if __name__ == "__main__":
    main()
