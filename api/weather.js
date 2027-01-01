/* طقس حقيقي من Open-Meteo عبر الخادم: يمنع حدود المتصفح المشتركة ويعيد رقما صالحا فقط. */
module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=600, s-maxage=900");
  try {
    const params = new URL(req.url || "/", "http://x").searchParams;
    const lat = Number(params.get("lat"));
    const lon = Number(params.get("lon"));
    if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: "BAD_COORDS" }));
      return;
    }
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat.toFixed(2) +
      "&longitude=" + lon.toFixed(2) + "&current=temperature_2m,weather_code";
    const ctrl = new AbortController();
    const tm = setTimeout(function () { ctrl.abort(); }, 9000);
    let r, d;
    try {
      r = await fetch(url, { signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; AchikZineb/1.0)" } });
      d = await r.json();
    } finally {
      clearTimeout(tm);
    }
    const cur = d && d.current;
    if (!r.ok || !cur || typeof cur.temperature_2m !== "number" || typeof cur.weather_code !== "number") {
      res.statusCode = 502;
      res.end(JSON.stringify({ error: "WEATHER_UNAVAILABLE" }));
      return;
    }
    res.statusCode = 200;
    res.end(JSON.stringify({
      temperature_2m: cur.temperature_2m,
      weather_code: cur.weather_code
    }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: "WEATHER_UNAVAILABLE" }));
  }
};
