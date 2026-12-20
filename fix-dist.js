const fs = require("fs");
const path = require("path");

const dist = "dist";

// 1) GitHub Pages "node_modules" klasörlerini yok saydığı için adını değiştir
const from = path.join(dist, "assets", "node_modules");
const to = path.join(dist, "assets", "vendor");
if (fs.existsSync(from)) fs.renameSync(from, to);

function walk(dir, fn) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p, fn);
    else fn(p);
  }
}

walk(dist, (p) => {
  if (/\.(js|html|json)$/.test(p)) {
    const s = fs.readFileSync(p, "utf8");
    if (s.includes("assets/node_modules")) {
      fs.writeFileSync(p, s.split("assets/node_modules").join("assets/vendor"));
    }
  }
});

// 2) 404.html (sayfa yenilenince yönlendirme çalışsın)
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));

// 3) Service worker için çevrimdışı dosya listesini üret
const liste = [];
walk(dist, (p) => {
  const rel = path.relative(dist, p).split(path.sep).join("/");
  if (rel === "sw.js" || rel === "404.html") return;
  liste.push(rel);
});
const swYol = path.join(dist, "sw.js");
if (fs.existsSync(swYol)) {
  const sw = fs.readFileSync(swYol, "utf8");
  fs.writeFileSync(swYol, sw.replace("/*PRECACHE*/ []", JSON.stringify(liste)));
  console.log("Çevrimdışı önbellek listesi:", liste.length, "dosya");
}