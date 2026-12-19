/**
 * Draws a round tub with a label wrapped around it. The label is cut into thin columns and each one
 * is placed where it would sit on a cylinder, so any flat artwork turns without a 3D library.
 */
export function drawTub(ctx: CanvasRenderingContext2D, label: CanvasImageSource & { width: number; height: number }, turn: number) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  const radius = width * 0.4;
  const tilt = radius * 0.13;
  const bodyHeight = (label.height / label.width) * 2 * Math.PI * radius;
  const cx = width / 2;
  const top = height - bodyHeight - tilt - height * 0.06;

  const ellipse = (y: number, r: number) => {
    ctx.beginPath();
    ctx.ellipse(cx, y, r, r * 0.13, 0, 0, Math.PI * 2);
  };

  // Shadow on the ground
  ctx.save();
  ctx.filter = `blur(${width * 0.025}px)`;
  ctx.fillStyle = "rgba(40,0,28,0.45)";
  ellipse(top + bodyHeight + tilt * 0.35, radius * 1.02);
  ctx.fill();
  ctx.restore();

  const step = 2;
  for (let x = -radius; x < radius; x += step) {
    const angle = Math.asin(Math.max(-1, Math.min(1, (x + step / 2) / radius)));
    const next = Math.asin(Math.max(-1, Math.min(1, (x + step * 1.5) / radius)));
    const u = (((angle / (2 * Math.PI) + turn) % 1) + 1) % 1;
    const slice = Math.max(1, ((next - angle) / (2 * Math.PI)) * label.width);
    const sx = Math.min(u * label.width, label.width - slice);
    ctx.drawImage(label, sx, 0, slice, label.height, cx + x, top + tilt * Math.cos(angle), step + 0.6, bodyHeight);
  }

  // Light from the left, shade on both sides
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - radius, top);
  ctx.ellipse(cx, top, radius, tilt, 0, Math.PI, 0, true);
  ctx.lineTo(cx + radius, top + bodyHeight);
  ctx.ellipse(cx, top + bodyHeight, radius, tilt, 0, 0, Math.PI);
  ctx.closePath();
  ctx.clip();
  const light = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
  light.addColorStop(0, "rgba(30,0,20,0.5)");
  light.addColorStop(0.16, "rgba(30,0,20,0.08)");
  light.addColorStop(0.3, "rgba(255,255,255,0.2)");
  light.addColorStop(0.42, "rgba(255,255,255,0)");
  light.addColorStop(0.74, "rgba(30,0,20,0.1)");
  light.addColorStop(1, "rgba(30,0,20,0.6)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // Lid
  const lidRadius = radius * 1.035;
  const lidTilt = lidRadius * 0.13;
  const rim = radius * 0.17;
  const lidTop = top - rim * 0.72;
  const side = ctx.createLinearGradient(cx - lidRadius, 0, cx + lidRadius, 0);
  side.addColorStop(0, "#2c0020");
  side.addColorStop(0.3, "#7a2a5f");
  side.addColorStop(0.5, "#56123f");
  side.addColorStop(1, "#25001a");
  ctx.fillStyle = side;
  ctx.beginPath();
  ctx.moveTo(cx - lidRadius, lidTop);
  ctx.lineTo(cx - lidRadius, lidTop + rim);
  ctx.ellipse(cx, lidTop + rim, lidRadius, lidTilt, 0, Math.PI, 0, true);
  ctx.lineTo(cx + lidRadius, lidTop);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#6b2152";
  ellipse(lidTop, lidRadius);
  ctx.fill();
  ctx.fillStyle = "#581541";
  ellipse(lidTop + lidTilt * 0.08, lidRadius * 0.9);
  ctx.fill();
}
