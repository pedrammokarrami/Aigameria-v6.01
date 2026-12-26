import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractCleanTopicPhrase,
  detectDomainCategory,
  extractProjectIntent,
  sanitizeLayaResponse,
  calculateNextTokenMetrics,
  STUDIO_EMPLOYEES,
  buildRoomEnvironmentDecor,
} from './intentExtractor';

test('extractCleanTopicPhrase extracts exact Persian topics from natural prompts', () => {
  assert.equal(extractCleanTopicPhrase('یه سایت ورزشی بزن'), 'سایت ورزشی');
  assert.equal(extractCleanTopicPhrase('یه سایت آرایشی میخوام'), 'سایت آرایشی');
  assert.equal(extractCleanTopicPhrase('لطفاً برام یک پلتفرم املاک لوکس طراحی کن'), 'پلتفرم املاک لوکس');
  assert.equal(extractCleanTopicPhrase('فروشگاه لوازم آرایشی بساز'), 'فروشگاه لوازم آرایشی');
});

test('detectDomainCategory identifies sports, beauty, and other domains accurately', () => {
  assert.equal(detectDomainCategory('یه سایت ورزشی بزن'), 'sports');
  assert.equal(detectDomainCategory('یه سایت آرایشی میخوام'), 'beauty');
  assert.equal(detectDomainCategory('سایت کلینیک پزشکی'), 'medical');
  assert.equal(detectDomainCategory('پلتفرم صرافی رمزارز'), 'crypto');
});

test('STUDIO_EMPLOYEES defines 4 distinct human characters with separate desks and outside positions', () => {
  assert.equal(STUDIO_EMPLOYEES.length, 4);
  const deskKeys = new Set(STUDIO_EMPLOYEES.map((e) => e.deskPosition.join(',')));
  const outsideKeys = new Set(STUDIO_EMPLOYEES.map((e) => e.outsidePosition.join(',')));
  const skinTones = new Set(STUDIO_EMPLOYEES.map((e) => e.skinHex));
  const hairStyles = new Set(STUDIO_EMPLOYEES.map((e) => e.hairStyle));

  // Every employee has a separate desk, separate outside spawn, and distinct human appearance
  assert.equal(deskKeys.size, 4);
  assert.equal(outsideKeys.size, 4);
  assert.equal(skinTones.size, 4);
  assert.equal(hairStyles.size, 4);
});

test('buildRoomEnvironmentDecor configures room objects and decor tailored to chat topic', () => {
  const sportsDecor = buildRoomEnvironmentDecor('sports', 'سایت ورزشی');
  assert.equal(sportsDecor.wallArtStyle, 'athletic_rings');
  assert.ok(sportsDecor.environmentNameFa.includes('سایت ورزشی'));
  assert.ok(sportsDecor.propsListFa.some((p) => p.includes('دمبل')));

  const beautyDecor = buildRoomEnvironmentDecor('beauty', 'سایت آرایشی');
  assert.equal(beautyDecor.wallArtStyle, 'botanical_arch');
  assert.ok(beautyDecor.environmentNameFa.includes('سایت آرایشی'));
  assert.ok(beautyDecor.propsListFa.some((p) => p.includes('سرم')));
});

test('extractProjectIntent coordinates preview button label, room decor, and Laya friendly response', () => {
  const sportsIntent = extractProjectIntent('یه سایت ورزشی بزن');
  assert.equal(sportsIntent.topicTitle, 'سایت ورزشی');
  assert.equal(sportsIntent.previewButtonLabel, '✨ مشاهده زنده سایت ورزشی');
  assert.equal(sportsIntent.category, 'sports');
  assert.equal(sportsIntent.roomDecor.wallArtStyle, 'athletic_rings');
  assert.ok(sportsIntent.layaFriendlyReply.includes('سایت ورزشی'));
  assert.ok(!sportsIntent.layaFriendlyReply.includes('import React'));
  assert.ok(!sportsIntent.layaFriendlyReply.includes('```'));

  const beautyIntent = extractProjectIntent('یه سایت آرایشی میخوام');
  assert.equal(beautyIntent.topicTitle, 'سایت آرایشی');
  assert.equal(beautyIntent.previewButtonLabel, '✨ مشاهده زنده سایت آرایشی');
  assert.equal(beautyIntent.category, 'beauty');
  assert.equal(beautyIntent.roomDecor.wallArtStyle, 'botanical_arch');
  assert.ok(beautyIntent.layaFriendlyReply.includes('سایت آرایشی'));
});

test('sanitizeLayaResponse strips markdown code blocks and raw TypeScript/React syntax', () => {
  const dirty = `سلام! این کد شماست:
\`\`\`tsx
import React from 'react';
export function App() { return <div>Test</div>; }
\`\`\`
import { useState } from 'react';
پروژه شما آماده است.`;

  const clean = sanitizeLayaResponse(dirty);
  assert.ok(!clean.includes('import React'));
  assert.ok(!clean.includes('export function'));
  assert.ok(!clean.includes('```'));
  assert.ok(clean.includes('پروژه شما آماده است.'));
});

test('calculateNextTokenMetrics increments token counters and build count', () => {
  const initial = {
    sessionTokensUsed: 1200,
    tokenBudget: 100000,
    activeModel: 'Petros Spatial Core v4.2',
    cacheHitRatio: 94.2,
    buildsCompleted: 0,
    agentDistribution: {
      layaArchitect: 300,
      petrosCore: 500,
      ariaDesign: 250,
      kianSystems: 150,
    },
  };

  const updated = calculateNextTokenMetrics('یه سایت ورزشی بزن', initial);
  assert.equal(updated.buildsCompleted, 1);
  assert.ok(updated.sessionTokensUsed > initial.sessionTokensUsed);
});
