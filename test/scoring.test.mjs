import test from 'node:test';
import assert from 'node:assert/strict';
import {
  scoreLikertItem,
  scoreDimensions,
  classifyAttachmentQuadrant,
  matchNearestArchetype,
} from '../src/index.mjs';

test('scoreLikertItem handles forward, reverse, and clamping', () => {
  assert.equal(scoreLikertItem(5, { min: 1, max: 5, reverse: false }), 5);
  assert.equal(scoreLikertItem(5, { min: 1, max: 5, reverse: true }), 1);
  assert.equal(scoreLikertItem(2, { min: 1, max: 5, reverse: true }), 4);
  assert.equal(scoreLikertItem(9, { min: 1, max: 5, reverse: false }), 5);
});

test('scoreDimensions computes weighted normalized 0..100 scores', () => {
  const items = [
    { id: 'q1', dimension: 'anxiety' },
    { id: 'q2', dimension: 'anxiety', reverse: true },
    { id: 'q3', dimension: 'avoidance' },
  ];
  const scores = scoreDimensions(items, { q1: 5, q2: 1, q3: 2 }, { min: 1, max: 5 });
  assert.equal(scores.anxiety.normalized, 100);
  assert.equal(scores.avoidance.normalized, 25);
});

test('classifyAttachmentQuadrant maps all 4 ECR-R quadrants', () => {
  assert.equal(classifyAttachmentQuadrant(30, 25), 'secure');
  assert.equal(classifyAttachmentQuadrant(75, 30), 'anxious_preoccupied');
  assert.equal(classifyAttachmentQuadrant(20, 80), 'dismissive_avoidant');
  assert.equal(classifyAttachmentQuadrant(82, 74), 'fearful_avoidant');
});

test('matchNearestArchetype picks closest centroid', () => {
  const match = matchNearestArchetype(
    { openness: 85, conscientiousness: 40 },
    [
      { id: 'structured_builder', centroid: { openness: 40, conscientiousness: 90 } },
      { id: 'exploratory_maker', centroid: { openness: 88, conscientiousness: 45 } },
    ],
  );
  assert.equal(match.id, 'exploratory_maker');
  assert.ok(match.similarity >= 95);
});
