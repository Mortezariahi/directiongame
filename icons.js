/* ------------------------------------------------------------------
   آیکون‌ها: همه SVG دست‌ساز، مینیمال و روشن (حالت روز)
------------------------------------------------------------------ */
window.ICONS = (function () {
  'use strict';

  function svg(inner, extra) {
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" ' +
      (extra || '') + ' aria-hidden="true">' + inner + '</svg>';
  }

  /* ---------- پرنسس ---------- */
  var princess = svg([
    // سایه روی زمین
    '<ellipse cx="32" cy="58" rx="14" ry="3.4" fill="#000" opacity=".10"/>',
    // موهای بلند پشت
    '<path d="M32 9c-8 0-12 6-12 13 0 8 2 14 2 20h20c0-6 2-12 2-20 0-7-4-13-12-13z" fill="#7C5230"/>',
    // دامن
    '<path d="M32 27c-7 0-12.5 13-15.5 27 4.5 2.2 10 3.2 15.5 3.2S43 56.2 47.5 54C44.5 40 39 27 32 27z" fill="#EE86AD"/>',
    '<path d="M32 27c-3.4 0-6.6 12.7-8.6 27.9 2.7.4 5.6.6 8.6.6 3 0 5.9-.2 8.6-.6C38.6 39.7 35.4 27 32 27z" fill="#FFB3D0"/>',
    '<path d="M18 50.5c4.2 1.6 9 2.4 14 2.4s9.8-.8 14-2.4c.5 1.9.9 3.6 1.3 5.2-4.6 2-9.9 3-15.3 3s-10.7-1-15.3-3c.4-1.6.8-3.3 1.3-5.2z" fill="#E0699A" opacity=".55"/>',
    // بالاتنه
    '<path d="M26.6 19.5h10.8l1.3 8.6c-2.1 1.1-4.4 1.6-6.7 1.6s-4.6-.5-6.7-1.6l1.3-8.6z" fill="#E56E9C"/>',
    // کمربند طلایی
    '<path d="M25.6 26.4c4.2 1.7 8.6 1.7 12.8 0l.5 2.9c-4.5 1.8-9.3 1.8-13.8 0l.5-2.9z" fill="#F6C445"/>',
    // دست‌ها
    '<path d="M26.4 20.6c-2.6 2.4-4 5.6-4.2 9.4l3 .5c.4-3.2 1.6-5.8 3.6-7.8l-2.4-2.1z" fill="#F7D6BC"/>',
    '<path d="M37.6 20.6c2.6 2.4 4 5.6 4.2 9.4l-3 .5c-.4-3.2-1.6-5.8-3.6-7.8l2.4-2.1z" fill="#F7D6BC"/>',
    // صورت
    '<circle cx="32" cy="15" r="7.4" fill="#F7D6BC"/>',
    '<path d="M32 7.6c-4.6 0-7.4 2.8-7.4 6.6 2-1.7 4.5-2.5 7.4-2.5s5.4.8 7.4 2.5c0-3.8-2.8-6.6-7.4-6.6z" fill="#8A5C36"/>',
    '<circle cx="29.2" cy="15.4" r="1.05" fill="#4A3A2E"/>',
    '<circle cx="34.8" cy="15.4" r="1.05" fill="#4A3A2E"/>',
    '<path d="M30.3 18.4c1 .8 2.4.8 3.4 0" stroke="#C97E7E" stroke-width="1.1" fill="none" stroke-linecap="round"/>',
    '<circle cx="26.6" cy="17.6" r="1.5" fill="#F7A8C4" opacity=".65"/>',
    '<circle cx="37.4" cy="17.6" r="1.5" fill="#F7A8C4" opacity=".65"/>',
    // تاج
    '<path d="M25.4 8.2l2.2-4 2.2 2.6L32 3l2.2 3.8 2.2-2.6 2.2 4z" fill="#F6C445"/>',
    '<circle cx="32" cy="4.6" r="1.1" fill="#EF5D8A"/>'
  ].join(''), 'class="ic ic-princess"');

  /* ---------- قصر و پرنس ---------- */
  var castle = svg([
    '<ellipse cx="32" cy="59" rx="22" ry="3.2" fill="#000" opacity=".08"/>',
    // برج‌ها
    '<rect x="8" y="24" width="12" height="33" rx="1.5" fill="#EDE6D9"/>',
    '<rect x="44" y="24" width="12" height="33" rx="1.5" fill="#EDE6D9"/>',
    '<rect x="8" y="24" width="4" height="33" fill="#DBD1BE"/>',
    '<rect x="44" y="24" width="4" height="33" fill="#DBD1BE"/>',
    // ساختمان میانی
    '<rect x="19" y="31" width="26" height="26" rx="1.5" fill="#F6F1E7"/>',
    '<rect x="19" y="31" width="5" height="26" fill="#E6DECD"/>',
    // کنگره‌ها
    '<path d="M19 31h4v-4h4v4h4v-4h4v4h4v-4h4v4h2v-6H19z" fill="#E2D9C6"/>',
    // سقف مخروطی برج‌ها
    '<path d="M14 6l7 18H7z" fill="#6FA8DC"/>',
    '<path d="M50 6l7 18H43z" fill="#6FA8DC"/>',
    '<path d="M14 6l3.5 9L21 24h-7z" fill="#4F86C6" opacity=".55"/>',
    '<path d="M50 6l3.5 9L57 24h-7z" fill="#4F86C6" opacity=".55"/>',
    // پرچم‌ها
    '<path d="M14 6V2" stroke="#8A7C63" stroke-width="1.3" stroke-linecap="round"/>',
    '<path d="M14.7 2.4l6 1.8-6 1.8z" fill="#EF6E8E"/>',
    '<path d="M50 6V2" stroke="#8A7C63" stroke-width="1.3" stroke-linecap="round"/>',
    '<path d="M50.7 2.4l6 1.8-6 1.8z" fill="#EF6E8E"/>',
    // پنجره‌ها
    '<path d="M11 31a3 3 0 016 0v6h-6z" fill="#9FD0EE"/>',
    '<path d="M47 31a3 3 0 016 0v6h-6z" fill="#9FD0EE"/>',
    // دروازه‌ی قصر
    '<path d="M26 57V44a6 6 0 0112 0v13z" fill="#B98A5C"/>',
    '<path d="M26 57V44a6 6 0 016-6v19z" fill="#C99A6A"/>',
    '<path d="M32 38v19" stroke="#9C7048" stroke-width="1" opacity=".7"/>',
    // پرنس منتظر
    '<ellipse cx="32" cy="57.4" rx="6" ry="1.8" fill="#000" opacity=".10"/>',
    '<path d="M29.2 56.6v-6h5.6v6z" fill="#3D5A8C"/>',
    '<path d="M27.4 50.6c0-4 2-6.6 4.6-6.6s4.6 2.6 4.6 6.6z" fill="#5B8FD6"/>',
    '<path d="M27.4 50.6c0-4 2-6.6 4.6-6.6v6.6z" fill="#79A9EA"/>',
    '<circle cx="32" cy="41.4" r="3.4" fill="#F7D6BC"/>',
    '<path d="M32 38c-2.2 0-3.4 1.2-3.4 3 .9-.8 2-1.2 3.4-1.2s2.5.4 3.4 1.2c0-1.8-1.2-3-3.4-3z" fill="#4A3423"/>',
    '<path d="M29.4 37.8l5.2-1.4-.5 2.1h-4.2z" fill="#F6C445"/>'
  ].join(''), 'class="ic ic-castle"');

  /* ---------- دلفین ---------- */
  var dolphin = svg([
    '<path d="M6 34c6-10 18-15 30-13 5 .9 9 3.4 12 7-3 1.2-6 1.6-9 1.4 2.4 2.6 3.4 5.6 3 9-2.6-2.6-5.6-4-9-4.4-6-.6-12 1-18 5-4-1-7.2-2.6-9-5z" fill="#7FB6D9"/>',
    '<path d="M11 37c6-6 13-9 21-9-6.6 2-12.4 6-17.4 12-1.4-.8-2.6-1.8-3.6-3z" fill="#B7DCEF"/>',
    '<path d="M24 21l4 7c-3 .2-5.8.8-8.4 1.8 1-3.6 2.4-6.6 4.4-8.8z" fill="#6AA6CC"/>',
    '<path d="M27 39c3.4 1.4 6 3.6 8 6.6-3.6-.4-6.8-1.4-9.6-3z" fill="#6AA6CC"/>',
    '<circle cx="41.6" cy="26.6" r="1.4" fill="#2F4858"/>',
    '<path d="M44 30.6c1.8.6 3.4.8 5 .6" stroke="#5E93B4" stroke-width="1.1" fill="none" stroke-linecap="round"/>',
    // آب
    '<path d="M4 48c4-2.4 7-2.4 11 0s7 2.4 11 0 7-2.4 11 0 7 2.4 11 0" stroke="#8FD0EA" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    '<path d="M8 56c4-2.4 7-2.4 11 0s7 2.4 11 0 7-2.4 11 0" stroke="#B4E2F3" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
  ].join(''), 'class="ic ic-dolphin"');

  /* ---------- گل ---------- */
  var flower = svg([
    '<path d="M32 34v22" stroke="#5AA35F" stroke-width="2.6" stroke-linecap="round"/>',
    '<path d="M32 46c-5 0-8-2.6-9-7 5-.6 8 1.6 9 7z" fill="#6FBF73"/>',
    '<path d="M32 41c5 0 8-2.6 9-7-5-.6-8 1.6-9 7z" fill="#84CE87"/>',
    '<g>',
    '<ellipse cx="32" cy="16" rx="6.4" ry="8" fill="#FF9EC1"/>',
    '<ellipse cx="43" cy="24" rx="6.4" ry="8" fill="#FF9EC1" transform="rotate(72 43 24)"/>',
    '<ellipse cx="39" cy="36" rx="6.4" ry="8" fill="#FF9EC1" transform="rotate(144 39 36)"/>',
    '<ellipse cx="25" cy="36" rx="6.4" ry="8" fill="#FF9EC1" transform="rotate(216 25 36)"/>',
    '<ellipse cx="21" cy="24" rx="6.4" ry="8" fill="#FF9EC1" transform="rotate(288 21 24)"/>',
    '<circle cx="32" cy="26" r="6" fill="#FFD24C"/>',
    '<circle cx="32" cy="26" r="3" fill="#F7B32B"/>',
    '</g>'
  ].join(''), 'class="ic ic-flower"');

  /* ---------- کلید ---------- */
  var key = svg([
    '<circle cx="21" cy="22" r="11" fill="none" stroke="#EFB425" stroke-width="6"/>',
    '<circle cx="21" cy="22" r="11" fill="none" stroke="#FFD86B" stroke-width="2.6"/>',
    '<path d="M28.5 29.5L50 51" stroke="#EFB425" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M28.5 29.5L50 51" stroke="#FFD86B" stroke-width="2.4" stroke-linecap="round"/>',
    '<path d="M39 46l6 6M44 41l6 6" stroke="#EFB425" stroke-width="5" stroke-linecap="round"/>',
    '<circle cx="17.5" cy="18.5" r="2.4" fill="#FFF3C9" opacity=".85"/>'
  ].join(''), 'class="ic ic-key"');

  /* ---------- دروازه (بسته / باز) ---------- */
  var gate = svg([
    '<path d="M12 58V26a20 20 0 0140 0v32z" fill="#E7DFD0"/>',
    '<path d="M12 58V26a20 20 0 0120-20v52z" fill="#F3ECE0"/>',
    '<path d="M17 58V27a15 15 0 0130 0v31z" fill="#C08F5E"/>',
    '<path d="M17 58V27a15 15 0 0115-15v46z" fill="#D3A472"/>',
    '<path d="M32 12v46" stroke="#9C7048" stroke-width="1.2" opacity=".8"/>',
    '<path d="M17 34h30M17 44h30" stroke="#8A6039" stroke-width="2" opacity=".55"/>',
    '<circle cx="32" cy="39" r="4.2" fill="#F6C445"/>',
    '<circle cx="32" cy="38" r="1.5" fill="#8A6039"/>',
    '<path d="M31 39.4h2l-.6 3.4h-.8z" fill="#8A6039"/>'
  ].join(''), 'class="ic ic-gate"');

  var gateOpen = svg([
    '<path d="M12 58V26a20 20 0 0140 0v32z" fill="#E7DFD0"/>',
    '<path d="M12 58V26a20 20 0 0120-20v52z" fill="#F3ECE0"/>',
    '<path d="M17 58V27a15 15 0 0130 0v31z" fill="#CFE9C6"/>',
    '<path d="M17 58V27a15 15 0 018.6-13.6L26 58z" fill="#C08F5E"/>',
    '<path d="M47 58V27a15 15 0 00-8.6-13.6L38 58z" fill="#C08F5E"/>',
    '<path d="M20 58V29a12 12 0 015-9.4L24.6 58z" fill="#D3A472"/>',
    '<circle cx="24" cy="39" r="2.6" fill="#F6C445"/>',
    '<circle cx="40" cy="39" r="2.6" fill="#F6C445"/>'
  ].join(''), 'class="ic ic-gate-open"');

  /* ---------- درخت ---------- */
  var tree = svg([
    '<ellipse cx="32" cy="57" rx="13" ry="3.2" fill="#000" opacity=".10"/>',
    '<path d="M29.6 57V34h4.8v23z" fill="#9B6B43"/>',
    '<path d="M29.6 57V34h2.4v23z" fill="#AF7C51"/>',
    '<path d="M32 41c-3-2-4.6-5-5-9l4 3.4z" fill="#8A5C36"/>',
    '<circle cx="32" cy="22" r="14" fill="#65B96C"/>',
    '<circle cx="21" cy="29" r="9.5" fill="#5AAE62"/>',
    '<circle cx="43" cy="29" r="9.5" fill="#5AAE62"/>',
    '<circle cx="28" cy="17" r="8" fill="#82CD86"/>',
    '<circle cx="38" cy="24" r="6" fill="#7BC880" opacity=".8"/>',
    '<circle cx="24" cy="26" r="1.7" fill="#F27E9B"/>',
    '<circle cx="40" cy="18" r="1.7" fill="#F27E9B"/>',
    '<circle cx="34" cy="31" r="1.7" fill="#F27E9B"/>'
  ].join(''), 'class="ic ic-tree"');

  /* ---------- قایق پارویی ----------
     جای برگ نیلوفر را گرفت: کودک یاد بگیرد برای عبور از آب سوار قایق می‌شوند. */
  var boat = svg([
    // پاروها
    '<path d="M14 24l16 12" stroke="#A9763E" stroke-width="3.2" stroke-linecap="round"/>',
    '<ellipse cx="12" cy="22" rx="5" ry="3.2" fill="#C08B4A" transform="rotate(37 12 22)"/>',
    '<path d="M50 24L34 36" stroke="#A9763E" stroke-width="3.2" stroke-linecap="round"/>',
    '<ellipse cx="52" cy="22" rx="5" ry="3.2" fill="#C08B4A" transform="rotate(-37 52 22)"/>',
    // بدنه‌ی چوبی
    '<path d="M9 35h46c-2.5 10-9.5 15.5-23 15.5S11.5 45 9 35z" fill="#B4813F"/>',
    '<path d="M9 35h46c-.7 2.8-1.9 5.2-3.6 7.2H12.6C10.9 40.2 9.7 37.8 9 35z" fill="#CE9A54"/>',
    // لبه و نیمکت
    '<rect x="7.5" y="32.6" width="49" height="4.6" rx="2.3" fill="#8D6437"/>',
    '<rect x="24" y="37.5" width="16" height="3.2" rx="1.6" fill="#8D6437" opacity=".75"/>',
    // موج‌های کوچک زیر قایق
    '<path d="M14 53c3-2.2 6-2.2 9 0s6 2.2 9 0 6-2.2 9 0 6 2.2 9 0" stroke="#8FCBEA" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
  ].join(''), 'class="ic ic-boat"');

  /* ---------- قفل مرحله‌های باز نشده ---------- */
  var lock = svg([
    '<path d="M22 28v-6a10 10 0 0120 0v6" stroke="#9AA7B4" stroke-width="6" fill="none" stroke-linecap="round"/>',
    '<rect x="14" y="27" width="36" height="28" rx="7" fill="#B6C2CE"/>',
    '<circle cx="32" cy="39" r="4.2" fill="#fff"/>',
    '<rect x="30.2" y="41" width="3.6" height="7" rx="1.8" fill="#fff"/>'
  ].join(''), 'class="ic ic-lock"');

  /* ---------- نشانه‌های کوچک پیام‌ها (جای شکلک‌ها) ---------- */
  // لبه‌ی باغ: یک برگ ساده
  var leaf = svg([
    '<path d="M50 12C28 12 14 26 14 44c0 3 .4 5.7 1.2 8.2C31 52 46 40 50 12z" fill="#7CC47F"/>',
    '<path d="M50 12C36 22 24 34 15.2 52.2" stroke="#4E9F58" stroke-width="3" fill="none" stroke-linecap="round"/>'
  ].join(''), 'class="ic ic-leaf"');

  // آب عمیق: موج
  var wave = svg([
    '<path d="M6 26c5-4 10-4 15 0s10 4 15 0 10-4 15 0 7 3 7 3" stroke="#7FC4E8" stroke-width="5" fill="none" stroke-linecap="round"/>',
    '<path d="M6 40c5-4 10-4 15 0s10 4 15 0 10-4 15 0 7 3 7 3" stroke="#A6D8F0" stroke-width="5" fill="none" stroke-linecap="round"/>'
  ].join(''), 'class="ic ic-wave"');

  // قایق رفته: قطره
  var drop = svg(
    '<path d="M32 8c9 12 15 20 15 27a15 15 0 01-30 0c0-7 6-15 15-27z" fill="#8FCBEA"/>' +
    '<path d="M24 36a8 8 0 008 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>',
    'class="ic ic-drop"');

  // راهنما: لامپ ایده
  var bulb = svg([
    '<path d="M32 8a15 15 0 00-9 27v5h18v-5a15 15 0 00-9-27z" fill="#FFD98A"/>',
    '<path d="M32 8a15 15 0 00-9 27v5h4.5v-5A15 15 0 0132 8z" fill="#FFE9B8"/>',
    '<rect x="24" y="42" width="16" height="4.5" rx="2.2" fill="#C9A05A"/>',
    '<rect x="26" y="49" width="12" height="4.5" rx="2.2" fill="#C9A05A"/>',
    '<path d="M32 20v12" stroke="#C9A05A" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>'
  ].join(''), 'class="ic ic-bulb"');

  // انجام شد: تیک
  var check = svg(
    '<circle cx="32" cy="32" r="24" fill="#8FD494"/>' +
    '<path d="M21 33l7.5 7.5L44 25" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    'class="ic ic-check"');

  /* ---------- اسکله ---------- */
  var dock = svg([
    // پایه‌های چوبی
    '<rect x="12" y="40" width="6" height="15" rx="2" fill="#8D6437"/>',
    '<rect x="46" y="40" width="6" height="15" rx="2" fill="#8D6437"/>',
    // عرشه
    '<rect x="3" y="26" width="58" height="16" rx="3" fill="#C79A6B"/>',
    '<rect x="3" y="26" width="58" height="5" rx="2.5" fill="#DDB484"/>',
    '<path d="M15 26v16M27 26v16M39 26v16M51 26v16" stroke="#A87C4F" stroke-width="1.6"/>',
    '<rect x="3" y="39.5" width="58" height="2.5" fill="#A87C4F" opacity=".7"/>',
    // تیرک بستن قایق + طناب
    '<rect x="6" y="12" width="7" height="16" rx="3" fill="#A87C4F"/>',
    '<ellipse cx="9.5" cy="12.5" rx="4.6" ry="3" fill="#8D6437"/>',
    '<path d="M13 18c6 1.6 11 4 15 7" stroke="#EDE0C4" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    // موج کوچک زیر اسکله
    '<path d="M8 58c4-2 7-2 11 0s7 2 11 0 7-2 11 0" stroke="#9AD6EE" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
  ].join(''), 'class="ic ic-dock"');

  /* ---------- ستاره / قلب ---------- */
  var star = svg('<path d="M32 6l7.6 15.6L57 24l-12.6 12.4L47.4 54 32 45.8 16.6 54l3-17.6L7 24l17.4-2.4z" fill="#FFC93C" stroke="#EFA91B" stroke-width="1.6"/>', 'class="ic ic-star"');
  var starEmpty = svg('<path d="M32 6l7.6 15.6L57 24l-12.6 12.4L47.4 54 32 45.8 16.6 54l3-17.6L7 24l17.4-2.4z" fill="#EDE7DC" stroke="#D6CDBD" stroke-width="1.6"/>', 'class="ic ic-star"');
  var heart = svg('<path d="M32 55S8 40 8 25a12 12 0 0124-6 12 12 0 0124 6c0 15-24 30-24 30z" fill="#FF8FB4"/><path d="M32 55S8 40 8 25a12 12 0 0110-11.8C13 16 12 21 14 26c3 8 12 16 18 22z" fill="#FFB3CC"/>', 'class="ic ic-heart"');

  var soundOn = svg('<path d="M12 26h9l13-10v32L21 38h-9z" fill="#5C7A99"/><path d="M42 22c4 5 4 15 0 20M48 17c6 7 6 23 0 30" stroke="#5C7A99" stroke-width="3.4" fill="none" stroke-linecap="round"/>', 'class="ic ic-sound"');
  var soundOff = svg('<path d="M12 26h9l13-10v32L21 38h-9z" fill="#9AA7B4"/><path d="M42 24l14 16M56 24L42 40" stroke="#9AA7B4" stroke-width="3.6" stroke-linecap="round"/>', 'class="ic ic-sound"');

  /* ---------- راهنمای تصویری: عصای جادو ---------- */
  var hint = svg([
    '<path d="M14 50L40 24l6 6-26 26z" fill="#C9A05A"/>',
    '<path d="M14 50l4-10 6 6z" fill="#8D6437"/>',
    '<path d="M40 24l6 6 5-5-6-6z" fill="#F6C445"/>',
    // جرقه‌های جادو
    '<path d="M46 8l1.8 5.2L53 15l-5.2 1.8L46 22l-1.8-5.2L39 15l5.2-1.8z" fill="#FFD24C"/>',
    '<path d="M18 12l1.2 3.4L22.6 17l-3.4 1.2L18 21.6l-1.2-3.4L13.4 17l3.4-1.2z" fill="#FFE9B8"/>',
    '<path d="M55 30l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#FFE9B8"/>'
  ].join(''), 'class="ic ic-hint"');

  return {
    princess: princess,
    castle: castle,
    dolphin: dolphin,
    flower: flower,
    key: key,
    gate: gate,
    gateOpen: gateOpen,
    tree: tree,
    boat: boat,
    lock: lock,
    leaf: leaf,
    wave: wave,
    drop: drop,
    bulb: bulb,
    check: check,
    dock: dock,
    star: star,
    starEmpty: starEmpty,
    heart: heart,
    soundOn: soundOn,
    soundOff: soundOff,
    hint: hint
  };
})();
