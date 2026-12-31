import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildYouTubeEmbedUrl,
  computeProgressPercent,
  createAmbientMotes,
  createAmbientPetals,
  extractYouTubeVideoId,
  formatTime,
  wrapSlideIndex,
} from './greeting';
import {GREETING_CONFIG} from '../data/greetingConfig';

test('verbatim greeting message and song metadata match request exactly', () => {
  const expectedWish =
    '00.00 1 ม.ค 2027 ปีใหม่แล้วนะน้องภัทร เบ้บขอให้ปีนี้เป็นปีของภัทร ยิ้มเยอะๆ กินข้าวอร่อยทุกมื้อ พรไหนเจ๋งๆ พี่ยกให้หมดเลย ขอให้หลุดพ้นจากสิ่งที่ทำให้หนักใจ เป็นที่รักของทุกคนนะคะ เบ้บทำเองเว็บนี้ตั้งใจทำให้นะ หวังว่าจะชอบ เบ้บขอให้ฝนตกในวันที่ภัทรพกร่ม ขอให้ตื่นมาได้กินของที่ชอบ 🩷';

  assert.equal(GREETING_CONFIG.dateDisplay, '00.00 | 1 ม.ค. 2027');
  assert.equal(GREETING_CONFIG.recipientSalutation, 'ถึงน้องภัทร');
  assert.equal(GREETING_CONFIG.wishButtonLabel, 'คำอวยพรจากเบ้บ');
  assert.equal(GREETING_CONFIG.wishMessage, expectedWish);
  assert.equal(GREETING_CONFIG.music.title, 'เขียว เหลือง แดง');
  assert.equal(GREETING_CONFIG.music.artist, 'ปัน (PUN)');
  assert.equal(
    GREETING_CONFIG.music.lyricLine,
    'ฉันแค่อยากจะดูดาวไปกับเธอ เคานต์ดาวน์ไปกับเธอ',
  );
  assert.equal(GREETING_CONFIG.polaroids.length, 4);
});

test('formatTime handles normal, zero, and invalid inputs', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(20.9), '0:20');
  assert.equal(formatTime(65), '1:05');
  assert.equal(formatTime(-5), '0:00');
  assert.equal(formatTime(Number.NaN), '0:00');
});

test('wrapSlideIndex cycles cleanly across Polaroid list', () => {
  assert.equal(wrapSlideIndex(0, -1, 4), 3);
  assert.equal(wrapSlideIndex(3, 1, 4), 0);
  assert.equal(wrapSlideIndex(1, 2, 4), 3);
  assert.equal(wrapSlideIndex(0, 1, 0), 0);
});

test('computeProgressPercent clamps safely between 0 and 100', () => {
  assert.equal(computeProgressPercent(10, 20), 50);
  assert.equal(computeProgressPercent(25, 20), 100);
  assert.equal(computeProgressPercent(-4, 20), 0);
  assert.equal(computeProgressPercent(5, 0), 0);
});

test('extractYouTubeVideoId parses raw IDs and common YouTube URL formats', () => {
  assert.equal(extractYouTubeVideoId('4uDL-ZycW1M'), '4uDL-ZycW1M');
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=4uDL-ZycW1M&t=56s'),
    '4uDL-ZycW1M',
  );
  assert.equal(extractYouTubeVideoId('https://youtu.be/4uDL-ZycW1M?si=abc'), '4uDL-ZycW1M');
  assert.equal(extractYouTubeVideoId('invalid-link'), '');
});

test('buildYouTubeEmbedUrl attaches start timestamp and privacy domain', () => {
  const url = buildYouTubeEmbedUrl('4uDL-ZycW1M', 56, false);
  assert.ok(url);
  assert.match(url, /^https:\/\/www\.youtube-nocookie\.com\/embed\/4uDL-ZycW1M\?/);
  assert.match(url, /start=56/);
  assert.equal(buildYouTubeEmbedUrl('', 10, false), null);
});

test('ambient petal and mote generators stay within safe bounds', () => {
  const petals = createAmbientPetals(12);
  assert.equal(petals.length, 12);
  assert.ok(petals.every((p) => p.sizePx >= 9 && p.opacity > 0 && p.opacity < 1));

  const motes = createAmbientMotes(10);
  assert.equal(motes.length, 10);
  assert.ok(motes.every((m) => m.leftPercent >= 0 && m.leftPercent <= 100));
});
