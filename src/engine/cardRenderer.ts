import QRCode from 'qrcode';
import { getAnimalDataUri } from '../assets/animals';
import {
  getActiveQrImageUrl,
  getActiveShareUrl,
  SHARE_CONFIG,
} from '../config/share';
import type { MatchOutput, ResultProfile, ThemeConfig } from './types';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapChineseText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let current = '';
  for (const ch of text) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getRarityPalette(rarity: ResultProfile['rarity']): {
  bg: string;
  text: string;
  border: string;
} {
  switch (rarity) {
    case 'SSR':
      return { bg: '#FFF1C2', text: '#A86200', border: '#E8A838' };
    case 'SR':
      return { bg: '#FFE3EA', text: '#B83B5E', border: '#EB8CA6' };
    case 'R':
      return { bg: '#E3F2FD', text: '#2B6CB0', border: '#8ABCE6' };
    default:
      return { bg: '#F2ECE4', text: '#6D584B', border: '#CDBEB0' };
  }
}

async function resolveQrImage(): Promise<HTMLImageElement | null> {
  const customQrPath = getActiveQrImageUrl();
  if (customQrPath) {
    try {
      return await loadImage(customQrPath);
    } catch {
      // Fallback to URL-generated QR code if local file not found
    }
  }

  const shareUrl = getActiveShareUrl();
  if (shareUrl) {
    try {
      const qrDataUrl = await QRCode.toDataURL(shareUrl, {
        width: 220,
        margin: 1,
        color: {
          dark: '#3B2A20',
          light: '#FFFDF9',
        },
      });
      return await loadImage(qrDataUrl);
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Renders a 1080×1440 (3:4 Xiaohongshu ideal vertical aspect ratio) collectible
 * Q-style atlas card onto an offscreen HTML5 Canvas and returns a PNG data URL.
 * Automatically embeds the official mini-tool QR code when configured in SHARE_CONFIG.
 */
export async function renderShareCardPng(
  theme: ThemeConfig,
  match: MatchOutput
): Promise<string> {
  const { profile, matchPercent, dimensionScores } = match;
  const W = theme.cardTemplate.aspectWidth;
  const H = theme.cardTemplate.aspectHeight;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const fontStack =
    '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif';

  // 1. Warm Cream Scrapbook Base Background
  ctx.fillStyle = '#FDF7EE';
  ctx.fillRect(0, 0, W, H);

  // Subtle pastel radial glow in top half
  const topGlow = ctx.createRadialGradient(W / 2, 420, 60, W / 2, 420, 520);
  topGlow.addColorStop(0, profile.bgColor);
  topGlow.addColorStop(1, 'rgba(253, 247, 238, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H);

  // Subtle scrapbook dot texture
  ctx.fillStyle = 'rgba(130, 98, 74, 0.065)';
  for (let gx = 40; gx < W; gx += 48) {
    for (let gy = 40; gy < H; gy += 48) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Main Collectible Archive Card Frame
  const pad = 54;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(92, 64, 45, 0.12)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.restore();

  // Inner warm border
  drawRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 36);
  ctx.strokeStyle = 'rgba(130, 98, 74, 0.16)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // 3. Top Header Row (Brand + Archive Code + Rarity Stamp)
  const headerY = cardY + 74;
  ctx.fillStyle = '#8C7262';
  ctx.font = `600 26px ${fontStack}`;
  ctx.textAlign = 'left';
  ctx.fillText(`✦ ${theme.cardTemplate.brandTitle} · ${profile.code}`, cardX + 54, headerY);

  // Rarity Badge on top right
  const rPal = getRarityPalette(profile.rarity);
  const badgeW = 128;
  const badgeH = 52;
  const badgeX = cardX + cardW - 54 - badgeW;
  const badgeY = headerY - 37;
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 26);
  ctx.fillStyle = rPal.bg;
  ctx.fill();
  ctx.strokeStyle = rPal.border;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = rPal.text;
  ctx.font = `800 26px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.fillText(profile.rarity, badgeX + badgeW / 2, badgeY + 35);

  // 4. Center Q-Style Animal Stage
  const stageX = cardX + 54;
  const stageY = cardY + 110;
  const stageW = cardW - 108;
  const stageH = 420;

  drawRoundedRect(ctx, stageX, stageY, stageW, stageH, 36);
  ctx.fillStyle = profile.bgColor;
  ctx.fill();

  // Series pill inside top-left of stage
  drawRoundedRect(ctx, stageX + 26, stageY + 24, 128, 44, 22);
  ctx.fillStyle = 'rgba(255, 253, 249, 0.9)';
  ctx.fill();
  ctx.fillStyle = profile.themeColor;
  ctx.font = `700 22px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.fillText(profile.series, stageX + 26 + 64, stageY + 54);

  // Match percentage pill inside top-right of stage
  drawRoundedRect(ctx, stageX + stageW - 186, stageY + 24, 160, 44, 22);
  ctx.fillStyle = 'rgba(255, 253, 249, 0.9)';
  ctx.fill();
  ctx.fillStyle = '#4A3528';
  ctx.font = `700 22px ${fontStack}`;
  ctx.fillText(`契合度 ${matchPercent}%`, stageX + stageW - 106, stageY + 54);

  // Draw the crisp Q-Style SVG animal illustration
  const [animalImg, qrImg] = await Promise.all([
    loadImage(getAnimalDataUri(profile.illustrationId)),
    resolveQrImage(),
  ]);
  const artSize = 360;
  ctx.drawImage(
    animalImg,
    W / 2 - artSize / 2,
    stageY + (stageH - artSize) / 2 + 12,
    artSize,
    artSize
  );

  // 5. Title & Personality Tags
  const titleY = stageY + stageH + 68;
  ctx.fillStyle = '#3B2A20';
  ctx.font = `800 54px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.fillText(`你是「${profile.name}型」精神动物`, W / 2, titleY);

  ctx.fillStyle = '#9C8373';
  ctx.font = `600 22px ${fontStack}`;
  ctx.fillText(profile.englishName, W / 2, titleY + 36);

  // Draw tag pills centered
  const tagY = titleY + 58;
  ctx.font = `600 24px ${fontStack}`;
  const tagMetrics = profile.tags.map((t) => {
    const label = `# ${t}`;
    return { label, width: ctx.measureText(label).width + 44 };
  });
  const totalTagsW =
    tagMetrics.reduce((acc, m) => acc + m.width, 0) + (tagMetrics.length - 1) * 16;
  let curTagX = (W - totalTagsW) / 2;

  for (const tm of tagMetrics) {
    drawRoundedRect(ctx, curTagX, tagY, tm.width, 46, 23);
    ctx.fillStyle = profile.bgColor;
    ctx.fill();
    ctx.fillStyle = profile.themeColor;
    ctx.textAlign = 'center';
    ctx.fillText(tm.label, curTagX + tm.width / 2, tagY + 31);
    curTagX += tm.width + 16;
  }

  // 6. Signature Quote Box
  const quoteBoxX = cardX + 54;
  const quoteBoxY = tagY + 68;
  const quoteBoxW = cardW - 108;
  const quoteBoxH = 114;

  drawRoundedRect(ctx, quoteBoxX, quoteBoxY, quoteBoxW, quoteBoxH, 28);
  ctx.fillStyle = '#FAF3EA';
  ctx.fill();

  ctx.fillStyle = '#4A3528';
  ctx.font = `600 27px ${fontStack}`;
  ctx.textAlign = 'center';
  const quoteLines = wrapChineseText(ctx, profile.quote, quoteBoxW - 72);
  const startQuoteY =
    quoteBoxY + (quoteBoxH - (quoteLines.length - 1) * 38) / 2 + 10;
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startQuoteY + idx * 38);
  });

  // 7. 6-Dimension Attribute Bars (2 columns × 3 rows)
  const barsTopY = quoteBoxY + quoteBoxH + 42;
  const colGap = 44;
  const colW = (quoteBoxW - colGap) / 2;

  dimensionScores.slice(0, 6).forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = quoteBoxX + col * (colW + colGap);
    const by = barsTopY + row * 70;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#6E584B';
    ctx.font = `600 22px ${fontStack}`;
    ctx.fillText(item.dimension.name, bx, by);

    ctx.textAlign = 'right';
    ctx.fillStyle = profile.themeColor;
    ctx.font = `700 22px ${fontStack}`;
    ctx.fillText(item.dominantLabel, bx + colW, by);

    // Track
    const trackY = by + 15;
    drawRoundedRect(ctx, bx, trackY, colW, 16, 8);
    ctx.fillStyle = '#F0E6DA';
    ctx.fill();

    // Fill
    const fillW = Math.max(24, (colW * item.percent) / 100);
    drawRoundedRect(ctx, bx, trackY, fillW, 16, 8);
    ctx.fillStyle = profile.themeColor;
    ctx.fill();
  });

  // 8. Dashed Scrapbook Divider & Footer with Mini-Tool QR / Entry Badge
  const divY = barsTopY + 216;
  ctx.save();
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = 'rgba(130, 98, 74, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(quoteBoxX, divY);
  ctx.lineTo(quoteBoxX + quoteBoxW, divY);
  ctx.stroke();
  ctx.restore();

  const bestAnimal = theme.results.find((r) => r.id === profile.matches.best);
  const bffAnimal = theme.results.find((r) => r.id === profile.matches.bff);

  const today = new Date();
  const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(
    2,
    '0'
  )}.${String(today.getDate()).padStart(2, '0')}`;

  const footerTopY = divY + 34;

  // Left side metadata
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4A3528';
  ctx.font = `700 24px ${fontStack}`;
  ctx.fillText(
    `最合拍：${bestAnimal?.name ?? ''}  ·  灵魂搭子：${bffAnimal?.name ?? ''}`,
    quoteBoxX,
    footerTopY + 26
  );

  ctx.fillStyle = '#8C7262';
  ctx.font = `600 22px ${fontStack}`;
  ctx.fillText(
    `${theme.cardTemplate.watermark} · ${theme.cardTemplate.footerCta}`,
    quoteBoxX,
    footerTopY + 68
  );

  ctx.fillStyle = '#A89182';
  ctx.font = `600 20px ${fontStack}`;
  const shareUrl = getActiveShareUrl();
  const bottomLeftNote = shareUrl
    ? `${dateStr}  ·  ${SHARE_CONFIG.qrCaption}`
    : `${dateStr}  ·  小红书搜「${SHARE_CONFIG.toolName}」`;
  ctx.fillText(bottomLeftNote, quoteBoxX, footerTopY + 106);

  // Right side: Official QR Code (when configured) or neat XHS Mini-Tool entry badge
  if (qrImg) {
    const qrBoxSize = 132;
    const qrBoxX = quoteBoxX + quoteBoxW - qrBoxSize;
    const qrBoxY = divY + 18;

    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 18);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.strokeStyle = 'rgba(130, 98, 74, 0.22)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const qrPad = 10;
    ctx.drawImage(
      qrImg,
      qrBoxX + qrPad,
      qrBoxY + qrPad,
      qrBoxSize - qrPad * 2,
      qrBoxSize - qrPad * 2
    );
  } else {
    const pillW = 248;
    const pillH = 92;
    const pillX = quoteBoxX + quoteBoxW - pillW;
    const pillY = divY + 34;

    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22);
    ctx.fillStyle = '#FAF3EA';
    ctx.fill();
    ctx.strokeStyle = 'rgba(130, 98, 74, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = profile.themeColor;
    ctx.font = `800 22px ${fontStack}`;
    ctx.fillText(`小红书小工具`, pillX + pillW / 2, pillY + 38);

    ctx.fillStyle = '#6E584B';
    ctx.font = `600 20px ${fontStack}`;
    ctx.fillText(`搜「${SHARE_CONFIG.toolName}」`, pillX + pillW / 2, pillY + 70);
  }

  return canvas.toDataURL('image/png', 1.0);
}
