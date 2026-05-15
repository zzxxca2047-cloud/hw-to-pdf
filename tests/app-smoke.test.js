import test from 'node:test';
import assert from 'node:assert/strict';
import { translations } from '../src/translations.js';
import { resolveLang } from '../src/utils/resolveLang.js';

const required = [
  'title',
  'subtitle',
  'installApp',
  'privacyPolicy',
  'termsOfUse',
  'contactUs',
  'errorBoundaryTitle',
  'errorBoundaryDescription',
  'errorBoundaryAction'
];

test('translations include core languages', () => {
  assert.ok(translations.en);
  assert.ok(translations.ar);
});

test('translations include required UI keys', () => {
  for (const lang of ['en', 'ar']) {
    for (const key of required) {
      assert.ok(translations[lang][key], `${lang}.${key} missing`);
    }
  }
});

test('imageCount is a function for both languages', () => {
  assert.equal(typeof translations.en.imageCount, 'function');
  assert.equal(typeof translations.ar.imageCount, 'function');
});

test('resolveLang prefers stored language', () => {
  const env = {
    window: { localStorage: { getItem: () => 'en' } },
    document: { documentElement: { lang: 'ar' } },
    navigator: { language: 'ar-SA' }
  };

  assert.equal(resolveLang(env), 'en');
});

test('resolveLang falls back to document language then navigator', () => {
  assert.equal(resolveLang({ document: { documentElement: { lang: 'ar-EG' } } }), 'ar');
  assert.equal(resolveLang({ navigator: { language: 'ar-SA' } }), 'ar');
  assert.equal(resolveLang({}), 'en');
});
