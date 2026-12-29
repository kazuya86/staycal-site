// 12月の滞在地。a と b は月初からの日数（0.5 = 移動日の半日）
const stays = [
  ["福岡", "lime", 0, .5], ["札幌", "pink", .5, 3.5], ["福岡", "lime", 3.5, 7.5],
  ["仙台", "beige", 7.5, 10.5], ["福岡", "lime", 10.5, 13.5], ["東京", "blue", 13.5, 17.5],
  ["福岡", "lime", 17.5, 21.5], ["札幌", "pink", 21.5, 24.5], ["福岡", "lime", 24.5, 31],
];
const rail = document.getElementById("rail"), train = document.getElementById("train");
const at = (p) => stays.find(([, , a, b]) => p >= a && p < b)[0];

const cab = (side) => `<svg class="cab ${side}" viewBox="0 0 260 147" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 0C135 0 215 46 253 99C266 117 256 147 230 147H0Z" fill="url(#body)"/>
<path d="M0 102H254C262 114 260 124 256 134H0Z" fill="#B3DF62"/>
<path d="M26 15C110 19 170 50 200 88H39a13 13 0 0 1-13-13Z" fill="#18203F"/>
<path d="M39 27C100 31 150 52 174 74C130 55 80 46 39 45Z" fill="#fff" opacity=".22"/>
<ellipse cx="232" cy="91" rx="19" ry="8" transform="rotate(42 232 91)" fill="${side === "front" ? "#FFF3B0" : "#FF5D52"}"/>
<defs><linearGradient id="body" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#F3F6FF"/><stop offset="1" stop-color="#A9B6DC"/></linearGradient></defs></svg>`;

let days = "";
for (let d = 1; d <= 31; d++)
  days += `<label><input type="radio" name="day" value="${d}" aria-label="12月${d}日"${d === 16 ? " checked" : ""}><span>${d}</span></label>`;
const bands = stays.map(([t, c, a, b]) => `<i style="--a:${a};--w:${b - a};background:var(--${c})">${b - a > .5 ? t : ""}</i>`).join("");
train.insertAdjacentHTML("beforeend", cab("back") + `<div class="car">${days}<div class="bands" aria-hidden="true">${bands}</div></div>` + cab("front"));

function answer(d) {
  const from = at(d - 1), to = at(d - .5);
  document.getElementById("q").textContent = `12月${d}日、東京いる？`;
  document.getElementById("a").textContent =
    from !== to ? `移動日です。${from}から${to}へ。` : from === "東京" ? "います。" : `いません。${from}です。`;
}
function center(input, smooth) {
  const r = input.parentElement.getBoundingClientRect(), o = rail.getBoundingClientRect();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollBy({ left: r.left + r.width / 2 - o.left - o.width / 2, behavior: smooth && !calm ? "smooth" : "instant" });
}
train.addEventListener("change", (e) => { answer(+e.target.value); center(e.target, true); });
const start = train.querySelector("input:checked");
answer(+start.value);
center(start, false);
