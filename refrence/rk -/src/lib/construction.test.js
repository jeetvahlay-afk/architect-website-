import test from 'node:test';
import assert from 'node:assert/strict';
import { CONSTRUCTION_STAGES, getStageSpec, stepStage } from './construction.js';

test('defines all 5 progressive construction stages in order', () => {
  assert.equal(CONSTRUCTION_STAGES.length, 5);
  assert.deepEqual(
    CONSTRUCTION_STAGES.map((stage) => stage.shortLabel),
    ['Foundation', 'Framework', 'Envelope', 'Finishing', 'Completed'],
  );
  assert.deepEqual(
    CONSTRUCTION_STAGES.map((stage) => stage.completionPercent),
    [20, 40, 60, 80, 100],
  );
});

test('layers activate cumulatively across stages and clear construction props on finish', () => {
  const stage1 = getStageSpec(1);
  const stage3 = getStageSpec(3);
  const stage5 = getStageSpec(5);

  assert.equal(stage1.visibleLayers.excavationAndFootings, true);
  assert.equal(stage1.visibleLayers.structuralFrame, false);
  assert.equal(stage1.visibleLayers.constructionProps, true);

  assert.equal(stage3.visibleLayers.structuralFrame, true);
  assert.equal(stage3.visibleLayers.buildingEnvelope, true);
  assert.equal(stage3.visibleLayers.interiorAndExteriorFinish, false);

  assert.equal(stage5.visibleLayers.landscapeAndSiteComplete, true);
  assert.equal(stage5.visibleLayers.constructionProps, false);
});

test('clamps stage stepping strictly within 1 to 5', () => {
  assert.equal(stepStage(1, -1), 1);
  assert.equal(stepStage(1, 1), 2);
  assert.equal(stepStage(5, 1), 5);
  assert.equal(stepStage(5, -1), 4);
});
