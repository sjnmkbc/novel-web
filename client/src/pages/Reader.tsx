/**
 * Style direction: 夜航書頁 — reading is a warm paper stage inside a midnight
 * shell. Controls are sparse, progress is quiet, and every paragraph protects line length.
 */

import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronDown, Moon, Settings2, Sun } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import SiteHeader from "../components/SiteHeader";
import { getAdjacentChapters, getChapter, novel } from "../lib/novelData";
import { useReadingProgress } from "../hooks/useReadingProgress";

type ReaderProps = { chapterSlug: string; onSignIn: () => void };

export default function Reader({ chapterSlug, onSignIn }: ReaderProps) {
  const chapter = getChapter(chapterSlug);
  const { previous, next } = getAdjacentChapters(chapter.slug);
  const { progress, saveProgress } = useReadingProgress(novel.slug);
  const [readerTheme, setReaderTheme] = useState<"paper" | "night">("paper");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [bookmarked, setBookmarked] = useState(false);
  const initialProgress = progress?.chapterSlug === chapter.slug ? progress.ratio : 0;

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("night-voyage-reader-theme");
    const savedScale = window.localStorage.getItem("night-voyage-font-scale");
    if (savedTheme === "paper" || savedTheme === "night") setReaderTheme(savedTheme);
    if (savedScale) setFontScale(Number(savedScale));
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [chapter.slug]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : initialProgress;
      saveProgress(chapter.slug, ratio);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [chapter.slug, initialProgress, saveProgress]);

  const progressPercent = Math.round((progress?.chapterSlug === chapter.slug ? progress.ratio : initialProgress) * 100);
  const readerStyle = useMemo(() => ({ "--reader-scale": fontScale } as React.CSSProperties), [fontScale]);

  const toggleTheme = () => {
    const nextTheme = readerTheme === "paper" ? "night" : "paper";
    setReaderTheme(nextTheme);
    window.localStorage.setItem("night-voyage-reader-theme", nextTheme);
  };

  const adjustFont = (delta: number) => {
    const nextScale = Math.min(1.18, Math.max(0.88, Number((fontScale + delta).toFixed(2))));
    setFontScale(nextScale);
    window.localStorage.setItem("night-voyage-font-scale", String(nextScale));
  };

  return (
    <div className={`site-shell reader-shell reader-theme--${readerTheme}`}>
      <SiteHeader onSignIn={onSignIn} reader />
      <div className="reader-progress-line" aria-label={`目前閱讀進度 ${progressPercent}%`}><span style={{ width: `${progressPercent}%` }} /></div>
      <main className="reader-main" style={readerStyle}>
        <aside className="reader-sidebar">
          <Link className="back-link" href={`/novel/${novel.slug}`}><ArrowLeft size={15} /> 章節索引</Link>
          <div className="reader-sidebar-rule" />
          <p className="reader-sidebar-label">{novel.title}</p>
          <span className="reader-sidebar-volume">VOL. 01 / {novel.subtitle}</span>
          <div className="reader-chapter-marker"><span>CHAPTER</span><strong>{String(chapter.number).padStart(2, "0")}</strong><small>{chapter.title}</small></div>
          <div className="reader-sidebar-bottom"><span><Check size={13} /> 本機已保存</span><span>{progressPercent}%</span></div>
        </aside>

        <article className="reader-article">
          <header className="reader-article-head"><p className="section-kicker">{novel.subtitle} <span>/</span> CHAPTER {String(chapter.number).padStart(2, "0")}</p><h1>{chapter.title}</h1><p className="reader-summary">{chapter.summary}</p><div className="reader-byline"><span>{chapter.date}</span><span className="byline-line" /><span>{chapter.readTime} 閱讀</span></div></header>
          <div className="reader-body">
            {chapter.paragraphs.map((paragraph, index) => <p key={`${chapter.slug}-${index}`}>{paragraph}</p>)}
          </div>
          <div className="reader-end-mark"><span /><span className="end-diamond">◆</span><span /></div>
          <footer className="reader-next-card">
            <span className="section-kicker">THE NEXT SIGNAL / 下一盞燈</span>
            {next ? <Link href={`/read/${novel.slug}/${next.slug}`}><span><small>第 {String(next.number).padStart(2, "0")} 章</small><strong>{next.title}</strong></span><ArrowRight size={19} /></Link> : <span className="reader-finished"><Check size={18} /> 你已讀到目前最新章節</span>}
          </footer>
        </article>
      </main>
      <div className="reader-toolbar" aria-label="閱讀工具列">
        <button type="button" onClick={() => setBookmarked((value) => !value)} className={bookmarked ? "is-active" : ""} aria-label={bookmarked ? "取消書籤" : "加入書籤"}><Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} /></button>
        <button type="button" onClick={() => setSettingsOpen((value) => !value)} className={settingsOpen ? "is-active" : ""} aria-label="開啟閱讀設定"><Settings2 size={17} /></button>
        <button type="button" onClick={toggleTheme} aria-label="切換閱讀主題">{readerTheme === "paper" ? <Moon size={17} /> : <Sun size={17} />}</button>
      </div>
      {settingsOpen && <div className="reader-settings"><div><span>文字大小</span><div className="font-controls"><button type="button" onClick={() => adjustFont(-0.05)}>A−</button><span>{Math.round(fontScale * 100)}%</span><button type="button" onClick={() => adjustFont(0.05)}>A＋</button></div></div><p><ChevronDown size={14} /> 設定會保存在此裝置</p></div>}
      <div className="reader-mobile-nav"><Link href={previous ? `/read/${novel.slug}/${previous.slug}` : `/novel/${novel.slug}`}><ArrowLeft size={15} /> 上一章</Link><span>{String(chapter.number).padStart(2, "0")} / {String(novel.chapters.length - 1).padStart(2, "0")}</span><Link href={next ? `/read/${novel.slug}/${next.slug}` : "#"} className={!next ? "is-disabled" : ""}>下一章 <ArrowRight size={15} /></Link></div>
    </div>
  );
}
