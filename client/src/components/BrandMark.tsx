/**
 * Style direction: 夜航書頁 — the brand mark is a book-page crescent and one
 * navigation-lamp dot. Keep it visible, compact, and never replace it with text alone.
 */

type BrandMarkProps = {
  compact?: boolean;
};

export default function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <a className={`brand-mark ${compact ? "brand-mark--compact" : ""}`} href="/" aria-label="夜航書頁首頁">
      <img src="/manus-storage/night-voyage-mark_89980d3a.png" alt="" aria-hidden="true" />
      {!compact && (
        <span className="brand-lockup">
          <strong>夜航書頁</strong>
          <small>NIGHT VOYAGE / READING ROOM</small>
        </span>
      )}
    </a>
  );
}
