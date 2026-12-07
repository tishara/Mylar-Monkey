import { money } from "./format";

export type Order = {
  id: string; collection: string; flavors: string[]; flavorImgs: string[];
  packs: number; bags: number; total: number; qrLink: string;
  name: string; contact: string; email: string; notes: string;
};

const loadImg = (src: string) =>
  new Promise<HTMLImageElement | null>(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

/** Draws the shareable order ticket (1080×1500) customers send in the DM. */
export async function makeTicket(o: Order, logo: File | null, qr: File | null): Promise<HTMLCanvasElement> {
  const W = 1080, H = 1500, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d")!;
  try { await document.fonts.load("80px Anton"); await document.fonts.load("bold 20px 'Space Mono'"); } catch { /* fonts optional */ }
  x.fillStyle = "#041516"; x.fillRect(0, 0, W, H);
  const stripe = (y: number) => {
    x.save(); x.fillStyle = "#000"; x.fillRect(0, y, W, 34); x.fillStyle = "#d7ff1a";
    for (let i = -60; i < W + 60; i += 72) { x.beginPath(); x.moveTo(i, y + 34); x.lineTo(i + 36, y + 34); x.lineTo(i + 70, y); x.lineTo(i + 34, y); x.fill(); }
    x.restore();
  };
  stripe(0); stripe(H - 34);
  x.textAlign = "center";
  x.font = "110px Anton, Impact"; x.fillStyle = "#f4f2ea"; x.fillText("MYLAR", W / 2 - 190, 170);
  x.strokeStyle = "#d7ff1a"; x.lineWidth = 3; x.strokeText("MONKEY", W / 2 + 200, 170);
  x.font = "bold 30px 'Space Mono', monospace"; x.fillStyle = "#ff4a12"; x.fillText("ORDER TICKET  #" + o.id, W / 2, 230);

  const imgs = await Promise.all(o.flavorImgs.slice(0, 4).map(loadImg));
  const n = imgs.length, fw = n === 1 ? 420 : Math.min(300, (W - 120 - (n - 1) * 20) / n), fh = (fw * 4) / 3;
  const sx = (W - (n * fw + (n - 1) * 20)) / 2;
  imgs.forEach((im, i) => {
    const px = sx + i * (fw + 20), py = 280;
    x.fillStyle = "#fff"; x.fillRect(px - 6, py - 6, fw + 12, fh + 12);
    if (im) x.drawImage(im, px, py, fw, fh);
  });

  let y = 280 + fh + 70;
  x.font = "52px Anton, Impact"; x.fillStyle = "#f4f2ea";
  const fl = o.flavors.map(f => f.replace(/ \(.+\)$/, "")).join(" + ");
  x.fillText(fl.length > 34 ? fl.slice(0, 33) + "…" : fl, W / 2, y);
  x.font = "bold 26px 'Space Mono', monospace"; x.fillStyle = "#8ea6a2";
  x.fillText(o.collection.toUpperCase() + "  ·  " + o.flavors.map(f => (f.match(/\((.+)\)/) || ["", ""])[1]).join(" "), W / 2, y + 44);

  y += 90;
  const box = async (file: File | null, bx: number, label: string, col: string) => {
    x.setLineDash([14, 10]); x.strokeStyle = col; x.lineWidth = 4; x.strokeRect(bx, y, 300, 300); x.setLineDash([]);
    if (file) {
      const url = URL.createObjectURL(file);
      const im = await loadImg(url);
      if (im) { const s = Math.min(260 / im.width, 260 / im.height); x.drawImage(im, bx + 150 - (im.width * s) / 2, y + 150 - (im.height * s) / 2, im.width * s, im.height * s); }
      URL.revokeObjectURL(url);
    } else {
      x.font = "bold 24px 'Space Mono', monospace"; x.fillStyle = col; x.fillText("QR LINK:", bx + 150, y + 130);
      x.font = "20px 'Space Mono', monospace"; x.fillStyle = "#f4f2ea";
      const l = o.qrLink.replace(/^https?:\/\//, "");
      x.fillText(l.length > 22 ? l.slice(0, 21) + "…" : l, bx + 150, y + 170);
    }
    x.font = "30px Anton, Impact"; x.fillStyle = col; x.fillText(label, bx + 150, y + 345);
  };
  await box(logo, W / 2 - 330, "YOUR LOGO", "#d7ff1a");
  await box(qr, W / 2 + 30, "YOUR QR", "#ff4a12");

  y += 400;
  x.save(); x.translate(W / 2, y + 60); x.rotate(-0.025);
  x.fillStyle = "#ff4a12"; x.fillRect(-322, -52, 660, 120);
  x.fillStyle = "#d7ff1a"; x.fillRect(-330, -60, 660, 120);
  x.fillStyle = "#000"; x.font = "84px Anton, Impact"; x.fillText(money(o.total) + " SHIPPED", 0, 32);
  x.restore();
  x.font = "bold 28px 'Space Mono', monospace"; x.fillStyle = "#f4f2ea";
  x.fillText(o.bags + " BAGS  ·  " + o.name.toUpperCase().slice(0, 20) + "  ·  " + o.contact.slice(0, 20), W / 2, y + 175);
  x.fillStyle = "#8ea6a2"; x.font = "24px 'Space Mono', monospace";
  x.fillText("mylarmonkey.com  ·  delivered in 3-5 business days", W / 2, y + 220);
  return cv;
}

export const orderMessage = (o: Order) =>
  `Hi Mylar Monkey! New order #${o.id}\n${o.collection}: ${o.flavors.join(", ")}\n${o.bags} bags, ${money(o.total)} shipped\n` +
  `QR: ${o.qrLink || "image attached"}\nName: ${o.name} · ${o.contact}${o.email ? " · " + o.email : ""}${o.notes ? "\nNotes: " + o.notes : ""}`;
