const LINKS = [
  {
    word: "github",
    bg: "24292E",
    url: "https://github.com/AK20481",
  },
  {
    word: "youtube",
    bg: "FF0033",
    url: "https://www.youtube.com/@rank201altaccount7",
  },
  {
    word: "spotify",
    bg: "1DB954",
    url:
      "https://open.spotify.com/user/ltxfg6y4hz777jtcyntoc1npg?si=20adede348ab451b",
  },
  {
    word: "pixiv",
    bg: "0096FA",
    url: "https://www.pixiv.net/en/users/70595637",
  },
  {
    word: "soundcloud",
    bg: "FF5500",
    url: "https://soundcloud.com/user-756685775",
  },
  {
    word: "imdb",
    bg: "F5C518",
    url: "https://www.imdb.com/user/ur182244939/watchlist/?view=grid",
  },
  {
    word: "spacehey",
    bg: "1D4ED8",
    url: "https://spacehey.com/profile?id=4232720",
  },
];

function invertHex(hex) {
  const r = 255 - parseInt(hex.slice(0, 2), 16);
  const g = 255 - parseInt(hex.slice(2, 4), 16);
  const b = 255 - parseInt(hex.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

const container = document.getElementById("container");
const items = LINKS.map((entry) => {
  const strip = document.createElement("a");
  strip.className = "strip";
  strip.href = entry.url;
  strip.target = "_blank";
  strip.rel = "noopener noreferrer";
  strip.style.backgroundColor = `#${entry.bg}`;
  strip.style.color = invertHex(entry.bg);

  const wordEl = document.createElement("span");
  wordEl.className = "word";
  wordEl.textContent = entry.word;

  strip.appendChild(wordEl);
  container.appendChild(strip);
  return { word: entry.word, strip, wordEl };
});

const probeWrap = document.createElement("div");
probeWrap.style.position = "fixed";
probeWrap.style.left = "-9999px";
probeWrap.style.top = "-9999px";
probeWrap.style.visibility = "hidden";
probeWrap.style.pointerEvents = "none";
probeWrap.style.lineHeight = "1";
probeWrap.style.whiteSpace = "pre";
probeWrap.textContent = "M";

const probeBase = document.createElement("span");
probeBase.style.display = "inline-block";
probeBase.style.width = "0";
probeBase.style.height = "0";
probeBase.style.verticalAlign = "baseline";
probeWrap.appendChild(probeBase);
document.body.appendChild(probeWrap);

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });

function measureWordPixels(word, fontSize, fontFamily) {
  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const m = ctx.measureText(word);
  const pad = 24;
  const x0 = pad + Math.ceil(Math.max(0, m.actualBoundingBoxLeft || 0));
  const y0 = pad + Math.ceil(m.actualBoundingBoxAscent || fontSize);
  const cw = Math.ceil(
    x0 + Math.max(m.actualBoundingBoxRight || 0, m.width) + pad,
  );
  const ch = Math.ceil(
    y0 + (m.actualBoundingBoxDescent || fontSize * 0.5) + pad,
  );

  if (canvas.width < cw) canvas.width = cw;
  if (canvas.height < ch) canvas.height = ch;

  ctx.clearRect(0, 0, cw, ch);
  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(word, x0, y0);

  const data = ctx.getImageData(0, 0, cw, ch).data;

  let minY = -1;
  for (let y = 0; y < ch; y++) {
    const rowOffset = y * cw * 4;
    for (let x = 0; x < cw; x++) {
      if (data[rowOffset + x * 4 + 3] > 0) {
        minY = y;
        break;
      }
    }
    if (minY !== -1) break;
  }

  if (minY === -1) {
    return { drawnW: 0, drawnH: 0, leftOffset: 0, ascentPx: 0 };
  }

  let maxY = -1;
  for (let y = ch - 1; y >= minY; y--) {
    const rowOffset = y * cw * 4;
    for (let x = 0; x < cw; x++) {
      if (data[rowOffset + x * 4 + 3] > 0) {
        maxY = y;
        break;
      }
    }
    if (maxY !== -1) break;
  }

  let minX = -1;
  for (let x = 0; x < cw; x++) {
    for (let y = minY; y <= maxY; y++) {
      if (data[(y * cw + x) * 4 + 3] > 0) {
        minX = x;
        break;
      }
    }
    if (minX !== -1) break;
  }

  let maxX = -1;
  for (let x = cw - 1; x >= minX; x--) {
    for (let y = minY; y <= maxY; y++) {
      if (data[(y * cw + x) * 4 + 3] > 0) {
        maxX = x;
        break;
      }
    }
    if (maxX !== -1) break;
  }

  return {
    drawnW: maxX - minX + 1,
    drawnH: maxY - minY + 1,
    leftOffset: minX - x0,
    ascentPx: y0 - minY,
  };
}

function getTallestHeight(fontSize, fontFamily) {
  let tallest = 0;
  for (const item of items) {
    const h = measureWordPixels(item.word, fontSize, fontFamily).drawnH;
    if (h > tallest) tallest = h;
  }
  return tallest;
}

function getDomBaselineOffset(fontSize, fontFamily) {
  probeWrap.style.fontFamily = fontFamily;
  probeWrap.style.fontSize = `${fontSize}px`;
  return probeBase.getBoundingClientRect().top -
    probeWrap.getBoundingClientRect().top;
}

function layout() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const count = items.length;
  const fontFamily = getComputedStyle(document.body).fontFamily;

  const refSize = 100;
  ctx.font = `${refSize}px ${fontFamily}`;
  let longestWord = items[0].word;
  let longestRefWidth = 0;
  for (const item of items) {
    const w = ctx.measureText(item.word).width;
    if (w > longestRefWidth) {
      longestRefWidth = w;
      longestWord = item.word;
    }
  }

  const mathFontSize = refSize * (W / longestRefWidth);
  const mathTallestH = getTallestHeight(mathFontSize, fontFamily);

  let finalFontSize;
  const isTaller = mathTallestH * count > H;

  if (isTaller) {
    let lo = 1;
    let hi = mathFontSize;
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (getTallestHeight(mid, fontFamily) * count <= H) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    finalFontSize = lo;
  } else {
    let lo = mathFontSize * 0.5;
    let hi = mathFontSize * 2;
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (measureWordPixels(longestWord, mid, fontFamily).drawnW <= W) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    finalFontSize = lo;
  }

  const measurements = items.map((item) =>
    measureWordPixels(item.word, finalFontSize, fontFamily)
  );
  let tallestH = 0;
  for (const m of measurements) {
    if (m.drawnH > tallestH) tallestH = m.drawnH;
  }

  const stripH = isTaller ? H / count : tallestH;
  const baselineOffsetY = getDomBaselineOffset(finalFontSize, fontFamily);

  container.style.justifyContent = isTaller ? "stretch" : "space-evenly";

  for (let i = 0; i < count; i++) {
    const { strip, wordEl } = items[i];
    const m = measurements[i];

    if (isTaller) {
      strip.style.flex = "1";
      strip.style.height = "";
    } else {
      strip.style.flex = "none";
      strip.style.height = `${stripH}px`;
    }

    const drawnLeft = (W - m.drawnW) / 2;
    const drawnTop = (stripH - m.drawnH) / 2;

    wordEl.style.fontSize = `${finalFontSize}px`;
    wordEl.style.left = `${drawnLeft - m.leftOffset}px`;
    wordEl.style.top = `${drawnTop - (baselineOffsetY - m.ascentPx)}px`;
  }
}

window.addEventListener("resize", layout);
document.fonts.ready.then(layout);
layout();
