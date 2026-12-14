import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ANIMALS_CATALOG } from '../data/animals.ts';
import {
  buildMemoryDeck,
  getMemoryLevelConfig,
  getNextLevelIncrementLabel,
} from './memoryLogic.ts';
import {
  createInitialBoard,
  hasValidMoves,
  moveBoard,
  type Board2048,
} from './game2048Logic.ts';
import { evaluateVivaResult, VIVA_CHALLENGES } from './vivaLogic.ts';
import {
  AD_RULES,
  buildAdMobFamiliesRequestConfig,
  checkBrowseTimerAd,
  createInitialAdState,
  DEMO_INTERSTITIAL_ADS,
  isInterstitialOnCooldown,
  MINI_BANNER_ADS,
  record2048Loss,
  recordAnimalViewed,
  recordMemoryLoss,
  recordRewardedAdCompleted,
} from './adManager.ts';

describe('Memory Game progression (6 cards -> +2,+3,+4,+4,+8 capped)', () => {
  it('follows the exact requested pair progression and stays capped at +8 tier (48 cards)', () => {
    assert.deepEqual(
      [1, 2, 3, 4, 5, 6, 7, 10].map((lvl) => {
        const c = getMemoryLevelConfig(lvl);
        return { lvl, pairs: c.pairs, cards: c.cards, isCapped: c.isCapped };
      }),
      [
        { lvl: 1, pairs: 3, cards: 6, isCapped: false },
        { lvl: 2, pairs: 5, cards: 10, isCapped: false },
        { lvl: 3, pairs: 8, cards: 16, isCapped: false },
        { lvl: 4, pairs: 12, cards: 24, isCapped: false },
        { lvl: 5, pairs: 16, cards: 32, isCapped: false },
        { lvl: 6, pairs: 24, cards: 48, isCapped: true },
        { lvl: 7, pairs: 24, cards: 48, isCapped: true },
        { lvl: 10, pairs: 24, cards: 48, isCapped: true },
      ]
    );
    assert.equal(getNextLevelIncrementLabel(1), 2);
    assert.equal(getNextLevelIncrementLabel(2), 3);
    assert.equal(getNextLevelIncrementLabel(3), 4);
    assert.equal(getNextLevelIncrementLabel(4), 4);
    assert.equal(getNextLevelIncrementLabel(5), 8);
    assert.equal(getNextLevelIncrementLabel(6), null);
  });

  it('builds a valid shuffled deck with exact pairs from catalog', () => {
    const { config, deck } = buildMemoryDeck(ANIMALS_CATALOG, 6, () => 0.42);
    assert.equal(config.cards, 48);
    assert.equal(deck.length, 48);
    const counts = new Map<string, number>();
    for (const card of deck) {
      assert.equal(card.isFlipped, false);
      assert.equal(card.isMatched, false);
      counts.set(card.animalId, (counts.get(card.animalId) ?? 0) + 1);
    }
    assert.equal(counts.size, 24);
    for (const qty of counts.values()) {
      assert.equal(qty, 2);
    }
  });
});

describe('2048 game engine', () => {
  it('initializes with exactly 2 tiles of value 2 or 4', () => {
    const board = createInitialBoard(() => 0.25);
    const nonZero = board.flat().filter((v) => v > 0);
    assert.equal(nonZero.length, 2);
    assert.ok(nonZero.every((v) => v === 2 || v === 4));
  });

  it('merges each tile at most once per move and computes score accurately', () => {
    const board: Board2048 = [
      [2, 2, 2, 2],
      [4, 2, 2, 0],
      [0, 0, 8, 8],
      [2, 4, 8, 16],
    ];
    const left = moveBoard(board, 'left');
    assert.equal(left.moved, true);
    assert.deepEqual(left.board, [
      [4, 4, 0, 0],
      [4, 4, 0, 0],
      [16, 0, 0, 0],
      [2, 4, 8, 16],
    ]);
    assert.equal(left.gained, 4 + 4 + 4 + 16);
  });

  it('detects deadlocked game-over boards accurately', () => {
    const locked: Board2048 = [
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 2, 4, 2],
    ];
    assert.equal(hasValidMoves(locked), false);
    assert.equal(moveBoard(locked, 'up').moved, false);

    const mergeable: Board2048 = [
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 2, 4, 4],
    ];
    assert.equal(hasValidMoves(mergeable), true);
  });
});

describe('Viva o Amanhã engine', () => {
  it('contains all 4 missions and computes guardian ranks accurately', () => {
    assert.equal(VIVA_CHALLENGES.length, 4);
    assert.equal(evaluateVivaResult(16, [6, 5, 5]).guardian['pt-BR'], 'Guardiã do Amanhã');
    assert.equal(evaluateVivaResult(8, [3, 3, 2]).guardian['pt-BR'], 'Construtora de Pontes');
    assert.equal(evaluateVivaResult(2, [1, 0, 1]).guardian['pt-BR'], 'Semente do Amanhã');
  });
});

describe('AdManager interstitial rules, 75s cooldown, rewarded ads, and Families Policy', () => {
  it('triggers after 5 animal views and resets the counter', () => {
    let state = createInitialAdState(1000);
    for (let i = 1; i <= 4; i += 1) {
      const res = recordAnimalViewed(state, 1000 + i * 1000);
      assert.equal(res.shouldShowAd, false);
      state = res.nextState;
    }
    const fifth = recordAnimalViewed(state, 6000);
    assert.equal(fifth.shouldShowAd, true);
    assert.equal(fifth.reason, 'animals_viewed');
    assert.equal(fifth.nextState.animalsViewedSinceAd, 0);
  });

  it('triggers after 4 minutes of browsing', () => {
    const start = 10_000;
    const state = createInitialAdState(start);
    assert.equal(checkBrowseTimerAd(state, start + AD_RULES.BROWSE_INTERVAL_MS - 1).shouldShowAd, false);
    const due = checkBrowseTimerAd(state, start + AD_RULES.BROWSE_INTERVAL_MS);
    assert.equal(due.shouldShowAd, true);
    assert.equal(due.reason, 'browse_time');
  });

  it('enforces the 75-second cooldown between full-screen ads and resumes afterward', () => {
    let state = createInitialAdState(1000);
    const loss1 = record2048Loss(state, 10_000);
    assert.equal(loss1.shouldShowAd, true);
    assert.equal(loss1.reason, 'loss_2048');
    state = loss1.nextState;

    // 30 seconds later -> still inside 75s cooldown!
    assert.equal(isInterstitialOnCooldown(state, 40_000), true);
    const lossDuringCooldown = record2048Loss(state, 40_000);
    assert.equal(lossDuringCooldown.shouldShowAd, false);
    assert.equal(lossDuringCooldown.suppressedByCooldown, true);

    // 2 Memory losses right after 75s cooldown passes -> triggers!
    const afterCooldown = 10_000 + AD_RULES.INTERSTITIAL_COOLDOWN_MS + 1000;
    assert.equal(isInterstitialOnCooldown(state, afterCooldown), false);
    const mem1 = recordMemoryLoss(state, afterCooldown);
    assert.equal(mem1.shouldShowAd, false);
    const mem2 = recordMemoryLoss(mem1.nextState, afterCooldown + 5000);
    assert.equal(mem2.shouldShowAd, true);
    assert.equal(mem2.reason, 'loss_memory');
  });

  it('completing an optional rewarded ad grants cooldown protection and tracks count', () => {
    const state = createInitialAdState(1000);
    const afterReward = recordRewardedAdCompleted(state, 50_000);
    assert.equal(afterReward.totalRewardedAdsCompleted, 1);
    assert.equal(isInterstitialOnCooldown(afterReward, 80_000), true);
    const suppressedLoss = record2048Loss(afterReward, 80_000);
    assert.equal(suppressedLoss.shouldShowAd, false);
    assert.equal(suppressedLoss.suppressedByCooldown, true);
  });

  it('enforces Google Play Families Policy (G rating, non-personalized, child-directed) for all ads', () => {
    const childCfg = buildAdMobFamiliesRequestConfig(9);
    const adultCfg = buildAdMobFamiliesRequestConfig(32);
    assert.equal(childCfg.maxAdContentRating, 'G');
    assert.equal(childCfg.tagForChildDirectedTreatment, true);
    assert.equal(childCfg.tagForUnderAgeOfConsent, true);
    assert.equal(childCfg.nonPersonalizedAdsOnly, true);
    assert.equal(childCfg.familiesPolicyCompliant, true);
    assert.equal(childCfg.detectedMinorProfile, true);
    assert.equal(adultCfg.maxAdContentRating, 'G');
    assert.equal(adultCfg.detectedMinorProfile, false);

    assert.ok(DEMO_INTERSTITIAL_ADS.every((ad) => ad.contentRating === 'G'));
    assert.ok(MINI_BANNER_ADS.every((ad) => ad.contentRating === 'G'));
  });
});
