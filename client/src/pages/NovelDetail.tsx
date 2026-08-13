/**
 * Style direction: 夜航書頁 — the novel detail page behaves like a publisher's
 * contents sheet: tactile cover, metadata margins, and a linear chapter index.
 */

import { ArrowLeft, ArrowUpRight, Bookmark, CalendarDays, Clock3, LockKeyhole } from "lucide-react";
import { Link } from "wouter";
import SiteHeader from "../components/SiteHeader";
import { novel } from "../lib/novelData";

type NovelDetailProps = { onSignIn: () => void };

export default function NovelDetail({ onSignIn }: NovelDetailProps) {
  return (
    <div className="site-shell novel-page">
      <SiteHeader onSignIn={onSignIn} />
      <main>
        <section className="novel-intro section-frame">
          <div className="novel-intro-copy">
            <Link className="back-link" href="/"><ArrowLeft size={15} /> 返回作品目錄</Link>
            <p className="section-kicker">THE NOVEL / 作品誌</p>
            <h1>{novel.title}</h1>
            <p className="novel-subtitle">{novel.subtitle}</p>
            <p className="novel-lede">{novel.description}</p>
            <div className="novel-stats"><span><strong>{novel.chapters.length - 1}</strong>章已發布</span><span><strong>{novel.author}</strong>作者</span><span><strong>{novel.status}</strong>狀態</span></div>
            <Link className="primary-action" href={`/read/${novel.slug}/${novel.chapters[0].slug}`}><ArrowUpRight size={16} /> 從第一章開始</Link>
          </div>
          <div className="novel-intro-image"><img src={novel.detailImage} alt="雨夜桌面與翻開的紙頁" /><span className="image-note">A STORY ABOUT<br />THE WAY HOME</span></div>
        </section>

        <section className="chapter-index section-frame">
          <div className="chapter-index-head"><div><p className="section-kicker">CONTENTS / 章節索引</p><h2>雨季的站台</h2></div><span className="chapter-count">{novel.chapters.length} entries / 01</span></div>
          <div className="chapter-index-list">
            {novel.chapters.map((chapter) => {
              const upcoming = chapter.number === 5;
              return (
                <div className={`index-item ${upcoming ? "index-item--upcoming" : ""}`} key={chapter.slug}>
                  <span className="index-number">{String(chapter.number).padStart(2, "0")}</span>
                  <div className="index-main"><div className="index-title-line"><h3>{chapter.title}</h3>{upcoming && <span className="upcoming-tag"><LockKeyhole size={11} /> 即將發布</span>}</div><p>{chapter.summary}</p><div className="index-meta"><span><CalendarDays size={13} /> {chapter.date}</span><span><Clock3 size={13} /> {chapter.readTime}</span></div></div>
                  {upcoming ? <span className="index-locked"><LockKeyhole size={15} /></span> : <Link className="index-open" href={`/read/${novel.slug}/${chapter.slug}`} aria-label={`閱讀第 ${chapter.number} 章`}><ArrowUpRight size={18} /></Link>}
                </div>
              );
            })}
          </div>
          <div className="chapter-index-foot"><Bookmark size={15} /> 登入後可跨裝置保存閱讀進度與書籤 <button type="button" onClick={onSignIn}>了解同步方式</button></div>
        </section>
      </main>
      <footer className="site-footer section-frame"><span>© 2026 夜航書頁</span><span>THE STORY CONTINUES AFTER DARK.</span><Link href="/">回到首頁</Link></footer>
    </div>
  );
}
