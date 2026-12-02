/* =====================================================================
   supabase-config.js  —  ڕێکخستنی بنەڕەتی ماڵپەڕ
   ---------------------------------------------------------------------
   ئەم فایلە لە هەردوو لاپەڕەکە (index.html و admin.html) بەکاردێت.
   هەموو نرخەکان پڕکراونەتەوە و ئامادەیە بۆ بەکارهێنان.
   ===================================================================== */

// Supabase Project URL ("Eram Tailoring")
const SUPABASE_URL = "https://pmkyldmgzdlfjkhadgww.supabase.co";

// Publishable (anon) key — ئەمە گشتییە و پارێزراوە بە RLS، دەکرێت لە لاپەڕەدا بێت.
// ئاگاداربە: "service_role" / "secret" key هەرگیز لێرە دامەنێ!
const SUPABASE_ANON_KEY = "sb_publishable_ICGfeTd9AbSmIHvLfJByWw_SrpKaxb1";

// ژمارەی واتساپی فرۆشگا — بە شێوازی نێودەوڵەتی، تەنها ژمارە (بێ "+"، بێ بۆشایی، بێ هێڵ).
// عێراق/کوردستان = 964 + ژمارەکە بێ سفری سەرەتا.  نموونە: 0751 198 3857  ←  9647511983857
const SHOP_WHATSAPP_NUMBER = "9647511983857";

// ناوی فرۆشگا (لە سەرووی لاپەڕە و نامەکانی واتساپ دەردەکەوێت)
const SHOP_NAME = "نەخش و بەرگدرووی ئیرەم";

// کۆدی وڵات بۆ ژمارە مۆبایلە ناوخۆییەکان (0750… ← 964750…)
const DEFAULT_COUNTRY_CODE = "964";

// ناوی Storage bucket (هەمان ناوی کە لە SQL دروستمان کرد)
const STORAGE_BUCKET = "product-images";

/* ---------------------------------------------------------------------
   لێرە بەدواوە دەست مەدە ↓
   --------------------------------------------------------------------- */

// ئایا نرخەکانی سەرەوە دروستن؟
const IS_SUPABASE_CONFIGURED =
  /^https:\/\/[a-z0-9]{20}\.supabase\.co\/?$/i.test(SUPABASE_URL) &&
  SUPABASE_ANON_KEY.length > 20;

// دروستکردنی Supabase client
// (ئەگەر شتێک هەڵە بێت، client دروست ناکرێت و لاپەڕەکان پەیامێکی ڕوون
//  پیشان دەدەن لە شوێنی ئەوەی بشکێن)
let supabaseClient = null;
try {
  if (IS_SUPABASE_CONFIGURED && window.supabase) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (err) {
  console.error("Supabase client could not be created:", err);
  supabaseClient = null;
}
