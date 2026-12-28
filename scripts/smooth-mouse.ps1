# Moves the real mouse smoothly (about 200 steps a second, soft start and stop) while OBS records, for menu shots.
# powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File scripts\smooth-mouse.ps1 -Path "960,700;800,420;1200,640" -Ms "900;1200" [-Hold "0;300;0"] [-Drag]
# Path = real screen pixels, Ms = time per stretch, Hold = pause at each point, Drag = left button down on the whole way.
# Stops when another window than Minecraft is in front.
param([Parameter(Mandatory)][string]$Path, [Parameter(Mandatory)][string]$Ms, [string]$Hold = "", [switch]$Drag, [string]$Window = "Minecraft")
$ErrorActionPreference = "Stop"
Add-Type @"
using System; using System.Text; using System.Diagnostics; using System.Runtime.InteropServices;
public static class Glide {
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern void mouse_event(uint f, int x, int y, uint d, IntPtr e);
  [DllImport("winmm.dll")] static extern uint timeBeginPeriod(uint ms);
  [DllImport("winmm.dll")] static extern uint timeEndPeriod(uint ms);
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint f);
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  static bool Front(string w) { var s = new StringBuilder(256); GetWindowText(GetForegroundWindow(), s, 256); return s.ToString().StartsWith(w); }
  public static string Run(int[] x, int[] y, int[] ms, int[] hold, bool drag, string w) {
    SetProcessDPIAware(); foreach (var q in Process.GetProcessesByName("javaw")) if (q.MainWindowTitle.StartsWith(w)) SetForegroundWindow(q.MainWindowHandle);
    var g = Stopwatch.StartNew(); while (!Front(w) && g.ElapsedMilliseconds < 3000) System.Threading.Thread.Sleep(50); if (!Front(w)) return "not in front: " + w;
    IntPtr game = GetForegroundWindow(); SetWindowPos(game, (IntPtr)(-1), 0, 0, 0, 0, 19); // on top, so no other window gets into the recording
    timeBeginPeriod(1); int steps = 0;
    try {
      SetCursorPos(x[0], y[0]); if (drag) mouse_event(2, 0, 0, 0, IntPtr.Zero);
      System.Threading.Thread.Sleep(hold[0]);
      for (int i = 0; i < ms.Length; i++) {
        var t = Stopwatch.StartNew();
        while (true) {
          double k = Math.Min(1.0, t.Elapsed.TotalMilliseconds / ms[i]), e = k * k * k * (k * (k * 6 - 15) + 10);
          if (!Front(w)) return "stopped, another window is in front";
          SetCursorPos((int)Math.Round(x[i] + (x[i+1] - x[i]) * e), (int)Math.Round(y[i] + (y[i+1] - y[i]) * e)); steps++;
          if (k >= 1) break; System.Threading.Thread.Sleep(4);
        }
        System.Threading.Thread.Sleep(hold[i + 1]);
      }
    } finally { if (drag) mouse_event(4, 0, 0, 0, IntPtr.Zero); timeEndPeriod(1); SetWindowPos(game, (IntPtr)(-2), 0, 0, 0, 0, 19); }
    return "ok " + steps + " steps";
  }
}
"@
$p = @($Path -split ";" | ForEach-Object { ,@($_ -split "," | ForEach-Object { [int]$_ }) })
$m = [int[]]@($Ms -split ";"); $h = if ($Hold) { [int[]]@($Hold -split ";") } else { [int[]]@($p | ForEach-Object { 0 }) }
if ($m.Count -ne $p.Count - 1 -or $h.Count -ne $p.Count) { throw "Ms needs one value less than Path, Hold as many as Path" }
[Glide]::Run([int[]]@($p | ForEach-Object { $_[0] }), [int[]]@($p | ForEach-Object { $_[1] }), $m, $h, [bool]$Drag, $Window)
