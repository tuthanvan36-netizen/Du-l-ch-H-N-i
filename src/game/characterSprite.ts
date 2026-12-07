import { PlayerState } from './gameLogic';

/**
 * Draws the animated tour guide mascot "Hà My" in her rose-pink lotus Áo Dài
 * (#D94C82 / #F8B8D0), Nón Lá conical hat (#FAD9A6), and woven bamboo bag,
 * supporting Idle, Walk, Run, Jump, and Interact animations inspired by the
 * Pixel Game Sprite reference sheet.
 */
export function drawGuideSprite(
  ctx: CanvasRenderingContext2D,
  player: PlayerState,
  timeSec: number
): void {
  const { x, y, z, facing, anim, gaitDistance, squashX, squashY } = player;

  ctx.save();
  ctx.translate(x, y);

  // Soft ground shadow (shrinks slightly when jumping high)
  const shadowScale = Math.max(0.55, 1 - z / 90);
  ctx.fillStyle = 'rgba(38, 28, 26, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 15 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Elevate by jump Z and apply squash-and-stretch anchored at feet
  ctx.translate(0, -z);
  const flip = facing === 'left' ? -1 : 1;
  ctx.scale(flip * squashX, squashY);

  // Compute gait cycle from distance traveled (prevents skating)
  const stride = anim === 'walk' || anim === 'run' ? Math.sin(gaitDistance * 0.16) : 0;
  const bob =
    anim === 'idle'
      ? Math.sin(timeSec * 3.6) * 1.2
      : anim === 'walk' || anim === 'run'
        ? Math.abs(Math.cos(gaitDistance * 0.16)) * 2.4
        : 0;
  const lean = anim === 'run' ? 0.12 : anim === 'walk' ? 0.04 : 0;

  ctx.translate(0, -bob);
  ctx.rotate(lean);

  // Run motion dust puffs
  if (anim === 'run') {
    ctx.fillStyle = 'rgba(255, 243, 247, 0.75)';
    ctx.beginPath();
    ctx.arc(-16, 1, 3.5, 0, Math.PI * 2);
    ctx.arc(-22, -2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Legs & slippers (cream silk pants under Ao Dai)
  const leftLegX = -4 + stride * 5;
  const rightLegX = 4 - stride * 5;

  ctx.lineCap = 'round';
  ctx.strokeStyle = '#3B2828';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-4, -10);
  ctx.lineTo(leftLegX, 1);
  ctx.moveTo(4, -10);
  ctx.lineTo(rightLegX, 1);
  ctx.stroke();

  // Shoes
  ctx.fillStyle = '#FDE8EF';
  ctx.beginPath();
  ctx.ellipse(leftLegX + 1.5, 2, 3.5, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(rightLegX + 1.5, 2, 3.5, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing Ao Dai front & back panels (#D94C82 & #F8B8D0)
  const skirtFlare = anim === 'run' ? 5 : anim === 'jump' ? 4 : Math.abs(stride) * 2.5;
  ctx.fillStyle = '#D94C82';
  ctx.strokeStyle = '#6B243E';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, -24);
  ctx.lineTo(6, -24);
  ctx.lineTo(9 + skirtFlare, -5);
  ctx.quadraticCurveTo(0, -3, -9 - skirtFlare, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft blush pink highlight panel & lotus motif
  ctx.fillStyle = '#F8B8D0';
  ctx.beginPath();
  ctx.moveTo(-4, -22);
  ctx.lineTo(4, -22);
  ctx.lineTo(5 + skirtFlare * 0.4, -7);
  ctx.lineTo(-5 - skirtFlare * 0.4, -7);
  ctx.closePath();
  ctx.fill();

  // Little lotus petal detail on hem
  ctx.fillStyle = '#FFF3F7';
  ctx.beginPath();
  ctx.arc(0, -10, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Torso & Collar
  ctx.fillStyle = '#D94C82';
  ctx.beginPath();
  ctx.roundRect(-6.5, -31, 13, 12, 4);
  ctx.fill();
  ctx.stroke();

  // Crossbody bamboo woven bag (#FAD9A6)
  ctx.strokeStyle = '#926239';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-4, -30);
  ctx.lineTo(6, -19);
  ctx.stroke();
  ctx.fillStyle = '#FAD9A6';
  ctx.fillRect(3.5, -20, 6.5, 6);
  ctx.strokeRect(3.5, -20, 6.5, 6);

  // Arms (animated wave on interact or swing on walk)
  ctx.strokeStyle = '#FCE1D5';
  ctx.lineWidth = 3.2;
  if (anim === 'interact') {
    const wave = Math.sin(timeSec * 10) * 3;
    ctx.beginPath();
    ctx.moveTo(6, -28);
    ctx.lineTo(13, -34 + wave);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-6, -28);
    ctx.lineTo(-9 - stride * 3, -19);
    ctx.moveTo(6, -28);
    ctx.lineTo(9 + stride * 3, -19);
    ctx.stroke();
  }

  // Hair (back locks, #5A2E2E)
  ctx.fillStyle = '#5A2E2E';
  ctx.beginPath();
  ctx.ellipse(0, -34, 9.5, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head / Face
  ctx.fillStyle = '#FDE5D8';
  ctx.strokeStyle = '#5A2E2E';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -36, 7.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Rosy cheeks & sparkling eyes
  ctx.fillStyle = '#F472B6';
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.ellipse(-3.5, -34, 1.8, 1, 0, 0, Math.PI * 2);
  ctx.ellipse(4.5, -34, 1.8, 1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#3B2323';
  ctx.beginPath();
  ctx.arc(-1.6, -36, 1.3, 0, Math.PI * 2);
  ctx.arc(3.4, -36, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#B91C1C';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(1, -33.8, 1.8, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // Bangs
  ctx.fillStyle = '#5A2E2E';
  ctx.beginPath();
  ctx.arc(0, -38.5, 7.5, Math.PI, Math.PI * 2);
  ctx.fill();

  // Traditional Nón Lá conical hat (#FAD9A6 with pink ribbon & lotus trim)
  ctx.fillStyle = '#FAD9A6';
  ctx.strokeStyle = '#8A6238';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-15, -40);
  ctx.lineTo(0, -54);
  ctx.lineTo(15, -40);
  ctx.quadraticCurveTo(0, -37.5, -15, -40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pink lotus band & chin ribbon on hat
  ctx.fillStyle = '#D94C82';
  ctx.beginPath();
  ctx.arc(6, -42, 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
