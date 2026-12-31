/**
 * Open Psychometrics Scoring Engine
 * Zero-dependency deterministic Likert scoring, reverse-item handling,
 * 0-100 dimension normalization, 2D quadrant classification, and archetype matching.
 *
 * Maintained by SelfFacet — https://selffacet.com
 */

/**
 * Normalize a raw Likert response (e.g. 1..5 or 1..7) with optional reverse scoring.
 * @param {number} value Raw answer value
 * @param {{ min?: number, max?: number, reverse?: boolean }} [opts]
 * @returns {number} Adjusted score in [min, max]
 */
export function scoreLikertItem(value, opts = {}) {
  const min = opts.min ?? 1;
  const max = opts.max ?? 5;
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new TypeError(`Expected numeric Likert value, received ${typeof value}`);
  }
  const clamped = Math.min(max, Math.max(min, value));
  return opts.reverse ? min + max - clamped : clamped;
}

/**
 * Compute normalized 0..100 dimension scores from a list of items and user answers.
 * @param {Array<{ id: string, dimension: string, reverse?: boolean, weight?: number }>} items
 * @param {Record<string, number>} answers
 * @param {{ min?: number, max?: number }} [scale]
 * @returns {Record<string, { rawMean: number, normalized: number, answeredCount: number }>}
 */
export function scoreDimensions(items, answers, scale = {}) {
  const min = scale.min ?? 1;
  const max = scale.max ?? 5;
  const span = max - min;
  if (span <= 0) {
    throw new RangeError('Likert scale max must be greater than min');
  }

  /** @type {Record<string, { weightedSum: number, totalWeight: number, count: number }>} */
  const buckets = {};

  for (const item of items) {
    const raw = answers[item.id];
    if (typeof raw !== 'number' || Number.isNaN(raw)) continue;
    const weight = item.weight ?? 1;
    const adjusted = scoreLikertItem(raw, { min, max, reverse: Boolean(item.reverse) });

    if (!buckets[item.dimension]) {
      buckets[item.dimension] = { weightedSum: 0, totalWeight: 0, count: 0 };
    }
    buckets[item.dimension].weightedSum += adjusted * weight;
    buckets[item.dimension].totalWeight += weight;
    buckets[item.dimension].count += 1;
  }

  /** @type {Record<string, { rawMean: number, normalized: number, answeredCount: number }>} */
  const result = {};
  for (const [dim, b] of Object.entries(buckets)) {
    const rawMean = b.totalWeight > 0 ? b.weightedSum / b.totalWeight : min;
    const normalized = Math.round(((rawMean - min) / span) * 100);
    result[dim] = {
      rawMean: Number(rawMean.toFixed(2)),
      normalized: Math.min(100, Math.max(0, normalized)),
      answeredCount: b.count,
    };
  }
  return result;
}

/**
 * Classify a 2-axis attachment style profile (e.g. ECR-R Anxiety x Avoidance, 0..100).
 * @param {number} anxiety 0..100
 * @param {number} avoidance 0..100
 * @param {number} [threshold=50]
 * @returns {'secure' | 'anxious_preoccupied' | 'dismissive_avoidant' | 'fearful_avoidant'}
 */
export function classifyAttachmentQuadrant(anxiety, avoidance, threshold = 50) {
  const highAnxiety = anxiety >= threshold;
  const highAvoidance = avoidance >= threshold;
  if (!highAnxiety && !highAvoidance) return 'secure';
  if (highAnxiety && !highAvoidance) return 'anxious_preoccupied';
  if (!highAnxiety && highAvoidance) return 'dismissive_avoidant';
  return 'fearful_avoidant';
}

/**
 * Match a user's normalized dimension vector against archetype centroids using Euclidean distance.
 * @param {Record<string, number>} userVector Map of dimensionKey -> normalized score (0..100)
 * @param {Array<{ id: string, centroid: Record<string, number> }>} archetypes
 * @returns {{ id: string, distance: number, similarity: number }}
 */
export function matchNearestArchetype(userVector, archetypes) {
  if (!Array.isArray(archetypes) || archetypes.length === 0) {
    throw new Error('At least one archetype centroid is required');
  }

  let best = null;
  for (const arch of archetypes) {
    const keys = Object.keys(arch.centroid);
    let sqSum = 0;
    for (const k of keys) {
      const diff = (userVector[k] ?? 50) - arch.centroid[k];
      sqSum += diff * diff;
    }
    const distance = Math.sqrt(sqSum / Math.max(1, keys.length));
    const similarity = Math.max(0, Math.min(100, Math.round(100 - distance)));
    if (!best || distance < best.distance) {
      best = {
        id: arch.id,
        distance: Number(distance.toFixed(2)),
        similarity,
      };
    }
  }
  return best;
}
