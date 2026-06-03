-- ═══════════════════════════════════════════════════════════════
--  MSG FINANCIALS — Mock Data
--  Run in Supabase SQL Editor after schema.sql
-- ═══════════════════════════════════════════════════════════════


-- ─────────────────────────────────────────
-- BLOG POSTS
-- ─────────────────────────────────────────
INSERT INTO posts (slug, title_en, title_ur, excerpt_en, excerpt_ur, body_en, body_ur, category, status, published_at) VALUES

('gold-price-action-analysis',
 'Gold Price Action Analysis — Key Levels to Watch',
 'گولڈ پرائس ایکشن تجزیہ — اہم سطحیں',
 'Gold is approaching a critical resistance zone at 2380. Here''s what traders need to watch this week.',
 'گولڈ 2380 کی اہم مزاحمتی زون کے قریب پہنچ رہا ہے۔ اس ہفتے تاجروں کو کیا دیکھنا چاہیے۔',
 'Gold has been consolidating near the 2350–2380 range for the past two weeks. The key resistance sits at 2380, which has been tested three times without a clean breakout.

Watch for a daily close above 2380 to confirm bullish continuation toward 2420. On the downside, 2310 remains the critical support — a break below this level would signal a deeper correction toward 2270.

The DXY (Dollar Index) is also a key factor. A weakening dollar typically supports gold prices, so keep an eye on upcoming Fed statements.',
 'گولڈ گزشتہ دو ہفتوں سے 2350 تا 2380 کی رینج میں مستحکم ہے۔ اہم مزاحمت 2380 پر ہے جسے تین بار ٹیسٹ کیا گیا ہے۔

2380 سے اوپر روزانہ بند ہونا 2420 کی طرف تیزی کی تصدیق کرے گا۔ نیچے کی طرف 2310 اہم سپورٹ ہے۔

ڈالر انڈیکس بھی ایک اہم عنصر ہے۔ کمزور ڈالر عام طور پر گولڈ کی قیمتوں کو سہارا دیتا ہے۔',
 'analysis', 'published', NOW() - INTERVAL '1 day'),

('weekly-forex-outlook',
 'Weekly Forex Outlook — EUR/USD & GBP/USD Setup',
 'ہفتہ وار فاریکس آؤٹ لک — EUR/USD اور GBP/USD',
 'This week''s forex setups are shaping up nicely. EUR/USD faces a decisive test at 1.0850 while GBP/USD eyes a breakout.',
 'اس ہفتے فاریکس سیٹ اپ اچھی طرح بن رہے ہیں۔ EUR/USD کو 1.0850 پر فیصلہ کن امتحان کا سامنا ہے۔',
 'EUR/USD is testing the 1.0850 resistance area. A breakout above this level opens the door for a move toward 1.0920. Key risk events this week include the ECB rate decision on Thursday and US CPI data on Wednesday.

GBP/USD has been on a strong uptrend and is now approaching the 1.2700 psychological level. A pullback to 1.2620 would present a good buying opportunity for swing traders.

Risk management tip: Keep position sizes small ahead of high-impact news events.',
 'EUR/USD 1.0850 مزاحمت کو ٹیسٹ کر رہا ہے۔ اس سطح سے اوپر بریک آؤٹ 1.0920 کی طرف جانے کا راستہ کھولتا ہے۔

GBP/USD مضبوط اپ ٹرینڈ میں ہے اور 1.2700 کی نفسیاتی سطح کے قریب ہے۔

رسک مینجمنٹ ٹپ: بڑی خبروں سے پہلے پوزیشن سائز چھوٹا رکھیں۔',
 'forecast', 'published', NOW() - INTERVAL '3 days'),

('economic-event-impact',
 'How Economic Events Impact Gold & Forex Markets',
 'اقتصادی واقعات گولڈ اور فاریکس مارکیٹ کو کیسے متاثر کرتے ہیں',
 'Understanding the relationship between economic data releases and market movements is essential for every trader.',
 'ہر تاجر کے لیے اقتصادی ڈیٹا اور مارکیٹ کی حرکت کے درمیان تعلق سمجھنا ضروری ہے۔',
 'The most market-moving economic events include:

1. US Non-Farm Payrolls (NFP) — Released the first Friday of every month. Strong NFP data typically strengthens the dollar and pressures gold.

2. Federal Reserve Interest Rate Decisions — Higher rates tend to strengthen the USD and weaken gold since gold pays no interest.

3. CPI (Inflation Data) — High inflation can actually support gold as a hedge, but if the Fed responds with rate hikes, it may pressure gold short-term.

4. Geopolitical Events — Wars, political instability, and banking crises drive gold higher as investors seek safe haven assets.

Always check the economic calendar before entering trades on days with scheduled high-impact events.',
 'مارکیٹ کو سب سے زیادہ متاثر کرنے والے اقتصادی واقعات:

1. US نان فارم پے رولز — ہر مہینے کے پہلے جمعہ کو جاری ہوتا ہے۔ مضبوط NFP ڈالر کو مضبوط کرتا ہے۔

2. فیڈرل ریزرو شرح سود کے فیصلے — زیادہ شرح سود USD کو مضبوط کرتی ہے۔

3. CPI افراط زر کا ڈیٹا — اعلی افراط زر گولڈ کو سپورٹ کر سکتا ہے۔

4. جیو پولیٹیکل واقعات — جنگیں اور سیاسی عدم استحکام گولڈ کو اوپر لے جاتا ہے۔',
 'education', 'published', NOW() - INTERVAL '5 days'),

('gold-daily-forecast-jan',
 'Gold Daily Forecast — January 2025',
 'گولڈ روزانہ پیشگوئی — جنوری 2025',
 'Today''s gold forecast with entry, stop loss, and take profit levels based on technical analysis.',
 'آج کی گولڈ پیشگوئی تکنیکی تجزیے کی بنیاد پر داخلے، اسٹاپ لوس اور منافع کی سطحیں۔',
 'Bias: Bullish above 2345

Entry Zone: 2345 – 2350
Stop Loss: 2328
Take Profit 1: 2365
Take Profit 2: 2380
Take Profit 3: 2400

Rationale: Gold is holding above the 50 EMA on H4 with a bullish engulfing candle on the daily chart. RSI is at 58, indicating room to move higher before overbought territory.',
 'تعصب: 2345 سے اوپر تیزی

داخلہ زون: 2345 – 2350
اسٹاپ لوس: 2328
منافع 1: 2365
منافع 2: 2380
منافع 3: 2400

وجہ: گولڈ H4 پر 50 EMA سے اوپر ہے اور روزانہ چارٹ پر بلش اینگلفنگ کینڈل ہے۔',
 'forecast', 'published', NOW() - INTERVAL '7 days');


-- ─────────────────────────────────────────
-- COURSES
-- ─────────────────────────────────────────
INSERT INTO courses (slug, title_en, title_ur, description_en, description_ur, price, mode, status, sort_order) VALUES

('forex-trading-basics',
 'Forex Trading Basics',
 'فاریکس ٹریڈنگ کی بنیادیں',
 'Start your trading journey from scratch. Learn how forex markets work, how to read charts, and how to place your first trade safely.',
 'اپنا ٹریڈنگ سفر شروع سے شروع کریں۔ جانیں کہ فاریکس مارکیٹ کیسے کام کرتی ہے، چارٹ کیسے پڑھیں۔',
 0, 'both', 'published', 1),

('gold-trading-masterclass',
 'Gold Trading Masterclass',
 'گولڈ ٹریڈنگ ماسٹر کلاس',
 'A comprehensive course on trading XAUUSD. Covers fundamental drivers, technical setups, risk management, and live trade examples.',
 'XAUUSD ٹریڈنگ پر ایک جامع کورس۔ بنیادی محرکات، تکنیکی سیٹ اپ، رسک مینجمنٹ اور لائیو ٹریڈ مثالیں شامل ہیں۔',
 15000, 'both', 'published', 2),

('advanced-price-action',
 'Advanced Price Action Trading',
 'ایڈوانس پرائس ایکشن ٹریڈنگ',
 'Master candlestick patterns, support & resistance, and market structure to trade without indicators.',
 'کینڈل اسٹک پیٹرن، سپورٹ اور ریزسٹنس، اور مارکیٹ اسٹرکچر میں مہارت حاصل کریں۔',
 20000, 'online', 'published', 3),

('risk-management-course',
 'Risk Management for Traders',
 'تاجروں کے لیے رسک مینجمنٹ',
 'The most overlooked skill in trading. Learn position sizing, drawdown management, and how to protect your capital.',
 'ٹریڈنگ میں سب سے نظر انداز کی جانے والی مہارت۔ پوزیشن سائزنگ اور اپنا سرمایہ محفوظ رکھنا سیکھیں۔',
 10000, 'online', 'published', 4);


-- ─────────────────────────────────────────
-- TRADING SIGNALS
-- ─────────────────────────────────────────
INSERT INTO signals (asset, direction, entry_price, stop_loss, take_profit_1, take_profit_2, take_profit_3, status, result, notes_en, notes_ur, is_published, published_at) VALUES

('XAUUSD', 'buy', 2348.50, 2328.00, 2365.00, 2380.00, 2400.00,
 'closed', 'win',
 'Gold bounced strongly from 2345 support. TP1 and TP2 hit. Closed at TP2.',
 'گولڈ نے 2345 سپورٹ سے مضبوطی سے اچھال لیا۔ TP1 اور TP2 پہنچ گئے۔',
 true, NOW() - INTERVAL '2 days'),

('XAUUSD', 'sell', 2382.00, 2398.00, 2365.00, 2350.00, NULL,
 'closed', 'loss',
 'Gold broke above resistance. Stop loss hit at 2398.',
 'گولڈ نے مزاحمت توڑ دی۔ اسٹاپ لوس 2398 پر لگا۔',
 true, NOW() - INTERVAL '4 days'),

('EURUSD', 'buy', 1.08520, 1.08200, 1.08850, 1.09200, NULL,
 'closed', 'win',
 'EUR/USD held 1.0820 support and pushed to TP1. Closed in profit.',
 'EUR/USD نے 1.0820 سپورٹ تھامی اور TP1 تک پہنچا۔',
 true, NOW() - INTERVAL '6 days'),

('XAUUSD', 'buy', 2355.00, 2338.00, 2372.00, 2388.00, 2405.00,
 'active', NULL,
 'Strong bullish setup on H4. Price holding above 2350 key support. Wait for confirmation candle.',
 'H4 پر مضبوط تیزی کا سیٹ اپ۔ قیمت 2350 اہم سپورٹ سے اوپر ہے۔ تصدیقی کینڈل کا انتظار کریں۔',
 true, NOW() - INTERVAL '1 hour'),

('GBPUSD', 'buy', 1.26450, 1.25900, 1.27000, 1.27500, NULL,
 'active', NULL,
 'GBP/USD broke above the descending trendline. Targeting the psychological 1.27 level.',
 'GBP/USD نے نیچے آنے والی ٹرینڈ لائن توڑ دی۔ نفسیاتی 1.27 سطح کا ہدف۔',
 true, NOW() - INTERVAL '3 hours'),

('XAUUSD', 'sell', 2390.00, 2405.00, 2375.00, 2360.00, 2345.00,
 'active', NULL,
 'Gold reached overbought on H1 RSI. Watching for bearish rejection at 2390 resistance.',
 'H1 RSI پر گولڈ اوور بوٹ ہو گیا۔ 2390 مزاحمت پر بیئرش ریجیکشن کا انتظار۔',
 false, NULL);


-- ─────────────────────────────────────────
-- VIDEOS
-- ─────────────────────────────────────────
INSERT INTO videos (title_en, title_ur, youtube_id, placement, is_active, sort_order) VALUES
('Today''s Gold Forecast', 'آج کی گولڈ پیشگوئی', 'dQw4w9WgXcQ', 'hero', true, 1);


-- ─────────────────────────────────────────
-- SITE SETTINGS (update ticker text)
-- ─────────────────────────────────────────
UPDATE site_settings SET value = 'GOLD HITS NEW PEAK · MARKET VOLATILITY INCREASES · FOREX RATES UPDATE · FED RATE DECISION AWAITS · OIL UP 2% · DOLLAR INDEX FALLS · EUR/USD AT KEY RESISTANCE'
WHERE key = 'ticker_text';
