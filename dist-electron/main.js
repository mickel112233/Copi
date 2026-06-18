import { BrowserWindow as e, Menu as t, Tray as n, app as r, ipcMain as i, nativeImage as a } from "electron";
import o from "node:path";
import { fileURLToPath as s } from "node:url";
//#region electron/main.ts
var c = o.dirname(s(import.meta.url));
process.env.APP_ROOT = o.join(c, "..");
var l = process.env.VITE_DEV_SERVER_URL, u = o.join(process.env.APP_ROOT, "dist-electron"), d = o.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = l ? o.join(process.env.APP_ROOT, "public") : d;
var f = null, p = null, m = null, h = null;
function g() {
	h = new n(a.createEmpty());
	let e = t.buildFromTemplate([
		{
			label: "Open Copi",
			click: () => b()
		},
		{
			label: "Show Orb",
			click: () => x()
		},
		{
			label: "Settings",
			click: () => {
				b(), f?.webContents.send("navigate", "/settings");
			}
		},
		{ type: "separator" },
		{
			label: "Quit",
			click: () => r.quit()
		}
	]);
	h.setToolTip("Copi"), h.setContextMenu(e);
}
function _() {
	p = new e({
		width: 80,
		height: 80,
		frame: !1,
		transparent: !0,
		alwaysOnTop: !0,
		resizable: !1,
		webPreferences: { preload: o.join(c, "preload.js") }
	}), p.setAlwaysOnTop(!0, "screen-saver"), l ? p.loadURL(`${l}#orb`) : p.loadFile(o.join(d, "index.html"), { hash: "orb" });
}
function v() {
	m = new e({
		width: 380,
		height: 550,
		frame: !1,
		transparent: !0,
		alwaysOnTop: !0,
		show: !1,
		skipTaskbar: !0,
		webPreferences: { preload: o.join(c, "preload.js") }
	}), m.setAlwaysOnTop(!0, "screen-saver"), l ? m.loadURL(`${l}#compact`) : m.loadFile(o.join(d, "index.html"), { hash: "compact" });
}
function y() {
	f = new e({
		width: 1200,
		height: 800,
		frame: !1,
		backgroundColor: "#0B0F14",
		show: !1,
		webPreferences: { preload: o.join(c, "preload.js") }
	}), l ? f.loadURL(l) : f.loadFile(o.join(d, "index.html"));
}
function b() {
	f || y(), f?.show(), f?.focus();
}
function x() {
	p || _(), p?.show();
}
r.whenReady().then(() => {
	g(), _(), v(), y(), f?.show();
}), i.on("open-compact", () => {
	if (p && m) {
		let e = p.getBounds();
		m.setPosition(e.x - 270, e.y - 420), m.show(), p.hide();
	}
}), i.on("close-compact", () => {
	m?.hide(), p?.show();
}), i.on("expand-to-full", () => {
	m?.hide(), b();
}), i.on("minimize-to-orb", () => {
	f?.hide(), p?.show();
}), i.on("close-app", () => {
	f?.hide();
}), i.on("minimize-app", () => {
	f?.minimize();
}), i.on("maximize-app", () => {
	f?.isMaximized() ? f.unmaximize() : f?.maximize();
});
//#endregion
export { u as MAIN_DIST, d as RENDERER_DIST, l as VITE_DEV_SERVER_URL };
