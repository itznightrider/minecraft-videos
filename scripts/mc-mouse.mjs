const BASE_URL = "http://127.0.0.1:17492";

async function req(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || `HTTP ${res.status}`);
  }
  return json;
}

function parseFlags(argv) {
  const out = { positional: [], flags: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        out.flags[key] = next;
        i++;
      } else {
        out.flags[key] = true;
      }
    } else {
      out.positional.push(a);
    }
  }
  return out;
}

async function main() {
  const [cmd = "status", ...rest] = process.argv.slice(2);
  const { positional, flags } = parseFlags(rest);
  const focus = flags.focus === undefined ? true : flags.focus !== "false";

  let result;
  if (cmd === "status") {
    result = await req("GET", "/status");
  } else if (cmd === "focus") {
    result = await req("POST", "/focus", {});
  } else if (cmd === "move") {
    const nx = Number(positional[0]);
    const ny = Number(positional[1]);
    const durationMs = Number(positional[2] || flags.ms || 350);
    result = await req("POST", "/move", { nx, ny, durationMs, focus });
  } else if (cmd === "hover-slot") {
    result = await req("POST", "/hover_slot", {
      section: flags.section || "container",
      row: Number(flags.row ?? 0),
      col: Number(flags.col ?? 0),
      containerRows: Number(flags.rows ?? 3),
      guiScale: flags["gui-scale"] ? Number(flags["gui-scale"]) : undefined,
      durationMs: Number(flags.ms ?? 350),
      click: typeof flags.click === "string" ? flags.click : "none",
      shift: Boolean(flags.shift),
      focus,
    });
  } else if (cmd === "click") {
    const body = {
      button: typeof flags.button === "string" ? flags.button : "left",
      shift: Boolean(flags.shift),
      focus,
    };
    if (positional[0] !== undefined && positional[1] !== undefined) {
      body.nx = Number(positional[0]);
      body.ny = Number(positional[1]);
    }
    result = await req("POST", "/click", body);
  } else if (cmd === "key") {
    result = await req("POST", "/key", { key: positional[0], focus });
  } else if (cmd === "disconnect") {
    result = await req("POST", "/disconnect", { focus: true });
  } else {
    throw new Error(
      `Unknown command "${cmd}". Use: status | focus | move <nx> <ny> [ms] | hover-slot | click | key <name> | disconnect`
    );
  }

  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
