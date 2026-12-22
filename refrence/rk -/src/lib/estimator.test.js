import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_AREA_SQFT,
  MIN_AREA_SQFT,
  calculateScopeEstimate,
  clampAreaSqFt,
} from './estimator.js';

test('clamps built-up area strictly within configured bounds', () => {
  assert.equal(clampAreaSqFt(200), MIN_AREA_SQFT);
  assert.equal(clampAreaSqFt(999999), MAX_AREA_SQFT);
  assert.equal(clampAreaSqFt(Number.NaN), 4500);
  assert.equal(clampAreaSqFt(6500.6), 6501);
});

test('produces phase shares summing cleanly to 100 percent', () => {
  const result = calculateScopeEstimate({
    discipline: 'Turnkey',
    projectType: 'Private Residence',
    areaSqFt: 4800,
    finishTier: 'Refined Bespoke',
    siteComplexity: 'Level / Open',
  });

  const shareTotal = result.phases.reduce((sum, phase) => sum + phase.sharePercent, 0);
  assert.equal(shareTotal, 100);
  assert.ok(result.totalWeeksMax > result.totalWeeksMin);
  assert.equal(result.suggestedCategory, 'Turnkey Project');
});

test('increases indicative timeline when finish tier and site complexity escalate', () => {
  const baseline = calculateScopeEstimate({
    discipline: 'Construction',
    projectType: 'Private Residence',
    areaSqFt: 5000,
    finishTier: 'Essential Architectural',
    siteComplexity: 'Level / Open',
  });

  const complex = calculateScopeEstimate({
    discipline: 'Construction',
    projectType: 'Commercial Block',
    areaSqFt: 18000,
    finishTier: 'Bespoke Architectural',
    siteComplexity: 'Sloped / Coastal',
  });

  assert.ok(complex.totalWeeksMin > baseline.totalWeeksMin);
  assert.ok(complex.totalWeeksMax > baseline.totalWeeksMax);
  assert.equal(complex.suggestedCategory, 'Construction Enquiry');
});

test('serializes a plain-text consultation brief containing key parameters', () => {
  const result = calculateScopeEstimate({
    discipline: 'Architecture',
    projectType: 'Pavilion / Villa',
    areaSqFt: 3200,
    finishTier: 'Bespoke Architectural',
    siteComplexity: 'Urban / Tight',
  });

  assert.match(result.consultationBrief, /Discipline: Architecture/);
  assert.match(result.consultationBrief, /3,200 sq ft/);
  assert.match(result.consultationBrief, /Urban \/ Tight/);
  assert.equal(result.suggestedCategory, 'Architectural Design');
});
