import type { WordFreq } from './segmenter';

export interface PositionedWord {
  text: string;
  size: number;
  x: number;
  y: number;
  rotate: number; // in radians
  weight: number; // relative frequency normalized 0 to 1
  width: number;
  height: number;
}

interface Rect2D {
  cx: number;
  cy: number;
  w: number;
  h: number;
  angle: number; // radians
  // Corner points cache
  corners?: { x: number; y: number }[];
}

/**
 * Get 4 corner points of a rotated rectangle.
 */
function getCorners(rect: Rect2D): { x: number; y: number }[] {
  if (rect.corners) return rect.corners;

  const dx = rect.w / 2;
  const dy = rect.h / 2;
  const cos = Math.cos(rect.angle);
  const sin = Math.sin(rect.angle);

  const localCorners = [
    { x: -dx, y: -dy },
    { x: dx, y: -dy },
    { x: dx, y: dy },
    { x: -dx, y: dy }
  ];

  rect.corners = localCorners.map(pt => ({
    x: rect.cx + (pt.x * cos - pt.y * sin),
    y: rect.cy + (pt.x * sin + pt.y * cos)
  }));

  return rect.corners;
}

/**
 * Collision detection using Separating Axis Theorem (SAT) for OBB (Oriented Bounding Box).
 */
function isColliding(r1: Rect2D, r2: Rect2D): boolean {
  const c1 = getCorners(r1);
  const c2 = getCorners(r2);

  // Axes to test: normals of the edges of both rectangles
  const axes: { x: number; y: number }[] = [];

  // Edges for r1
  for (let i = 0; i < 4; i++) {
    const p1 = c1[i];
    const p2 = c1[(i + 1) % 4];
    const edge = { x: p2.x - p1.x, y: p2.y - p1.y };
    // Normal: (-y, x)
    const normal = { x: -edge.y, y: edge.x };
    // Normalize normal
    const len = Math.hypot(normal.x, normal.y);
    axes.push({ x: normal.x / len, y: normal.y / len });
  }

  // Edges for r2
  for (let i = 0; i < 4; i++) {
    const p1 = c2[i];
    const p2 = c2[(i + 1) % 4];
    const edge = { x: p2.x - p1.x, y: p2.y - p1.y };
    const normal = { x: -edge.y, y: edge.x };
    const len = Math.hypot(normal.x, normal.y);
    axes.push({ x: normal.x / len, y: normal.y / len });
  }

  // Project both rectangles onto each axis and check for overlap
  for (const axis of axes) {
    let min1 = Infinity, max1 = -Infinity;
    let min2 = Infinity, max2 = -Infinity;

    for (const pt of c1) {
      const proj = pt.x * axis.x + pt.y * axis.y;
      if (proj < min1) min1 = proj;
      if (proj > max1) max1 = proj;
    }

    for (const pt of c2) {
      const proj = pt.x * axis.x + pt.y * axis.y;
      if (proj < min2) min2 = proj;
      if (proj > max2) max2 = proj;
    }

    // If there is a separating axis (no overlap), they do not collide
    if (max1 < min2 || max2 < min1) {
      return false;
    }
  }

  return true;
}

export interface LayoutOptions {
  width: number;
  height: number;
  minFontSize: number;
  maxFontSize: number;
  fontFamily: string;
  allowRotation: boolean; // 0 or 90 degrees
  maxWords: number;
  padding: number;
}

/**
 * Generate a positioned word cloud layout using Archimedean Spiral.
 */
export function calculateWordCloudLayout(
  words: WordFreq[],
  options: LayoutOptions
): PositionedWord[] {
  const {
    width,
    height,
    minFontSize,
    maxFontSize,
    fontFamily,
    allowRotation,
    maxWords,
    padding
  } = options;

  const limitWords = words.slice(0, maxWords);
  if (limitWords.length === 0) return [];

  const maxValue = limitWords[0].value;
  const minValue = limitWords[limitWords.length - 1].value;
  const valueRange = maxValue - minValue || 1;

  // Use a temporary canvas to measure text bounding boxes
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return [];

  const positionedWords: PositionedWord[] = [];
  const placedRects: Rect2D[] = [];

  const centerX = width / 2;
  const centerY = height / 2;

  for (let i = 0; i < limitWords.length; i++) {
    const word = limitWords[i];
    
    // Normalize weight between 0 and 1
    const weight = (word.value - minValue) / valueRange;
    
    // Map frequency to font size (linear mapping)
    const fontSize = Math.floor(minFontSize + weight * (maxFontSize - minFontSize));

    // Determine rotation
    let angle = 0;
    if (allowRotation) {
      // 30% chance of being vertical (90 deg = PI/2) for visual variety
      angle = Math.random() < 0.3 ? Math.PI / 2 : 0;
    }

    // Measure text dimensions
    ctx.font = `${fontSize}px ${fontFamily}`;
    const metrics = ctx.measureText(word.text);
    
    // Canvas measureText is not perfect, estimate height using font size
    const textWidth = Math.ceil(metrics.width) + padding * 2;
    const textHeight = Math.ceil(fontSize * 1.1) + padding * 2; // Add some height padding

    let attempt = 0;
    const maxAttempts = 1000;

    // Archimedean Spiral Parameters
    // r = a * theta
    const spiralStep = 3; // distance between spiral loops
    const angleStep = 0.15; // angle increment for checking positions
    let theta = 0;

    while (attempt < maxAttempts) {
      // Calculate coordinates on the spiral
      const radius = spiralStep * theta;
      const x = centerX + radius * Math.cos(theta);
      const y = centerY + radius * Math.sin(theta);

      // Check if coordinates are within layout bounds (optional, but prevents massive spill)
      if (x < 0 || x > width || y < 0 || y > height) {
        // Continue spiral but skip collision checking if too far out to save calculations
        theta += angleStep;
        attempt++;
        continue;
      }

      // Create test bounding box for OBB collision
      const testRect: Rect2D = {
        cx: x,
        cy: y,
        w: textWidth,
        h: textHeight,
        angle: angle
      };

      // Check collision against all already placed words
      let hasCollision = false;
      for (const placed of placedRects) {
        if (isColliding(testRect, placed)) {
          hasCollision = true;
          break;
        }
      }

      if (!hasCollision) {
        // Place word!
        positionedWords.push({
          text: word.text,
          size: fontSize,
          x: x,
          y: y,
          rotate: angle,
          weight: weight,
          width: textWidth,
          height: textHeight
        });

        placedRects.push(testRect);
        break;
      }

      // Move along the spiral
      theta += angleStep;
      attempt++;
    }

    // If we can't find a spot, the word is skipped (or we could shrink it, but skipping is standard for traditional cloud)
  }

  return positionedWords;
}
