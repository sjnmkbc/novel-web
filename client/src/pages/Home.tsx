/**
 * Style direction: 夜航書頁 — the home page is an asymmetric editorial desk:
 * index on the left, a warm paper novel card on the right, and progress as the visual anchor.
 */

import { ArrowUpRight, BookOpen, ChevronRight, Clock3, Sparkles } from "lucide-react";
import { Link } from "wouter";
import SiteHeader from "../components/SiteHeader";
import { novel } from "../lib/novelData";
import { useReadingProgress } from "../hooks/useReadingProgress";

type HomeProps = {
  onSignIn: () => void;
};

export default function Home({ onSignIn }: HomeProps) {
  const { progress } = useReadingProgress(novel.slug);
  const latestChapter = novel.chapters[3];
  const currentChapter = novel.chapters.find((chapter) => chapter.slug === progress?.chapterSlug) ?? latestChapter;
  const progressRatio = progress?.ratio ?? 0.42;

  return (
    <div className="site-shell home-page">
      <SiteHeader onSignIn={onSignIn} />
      <main>
        <section className="home-hero section-frame">
          <div className="hero-index">
            <div className="eyebrow"><span className="eyebrow-dot" /> 現在連載 / 01</div>
            <div className="hero-vertical-label">A QUIET PLACE FOR LONG-FORM FICTION</div>
            <div className="hero-index-rule" />
            <p className="hero-index-note">一頁一頁，走回故事還亮著的地方。</p>
          </div>
          <div className="hero-copy">
            <p className="kicker">NIGHT VOYAGE · READING ROOM</p>
            <h1>故事在夜裡<br /><em>替你留燈。</em></h1>
            <p className="hero-lede">給慢讀者的一間小說室。沒有喧鬧的推薦牆，只有一條清楚的章節航線，陪你從上次停下的地方繼續。</p>
            <div className="hero-cta-row">
              <Link className="primary-action" href={`/read/${novel.slug}/${currentChapter.slug}`}>
                <BookOpen size={17} aria-hidden="true" />
                繼續閱讀第 {String(currentChapter.number).padStart(2, "0")} 章
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="text-action" href={`/novel/${novel.slug}`}>查看作品目錄 <ChevronRight size={15} /></Link>
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-glow" />
            <img className="hero-art" src="/manus-storage/night-voyage-hero_59a2392d.png" alt="夜晚桌面上的翻開書頁與桌燈" />
            <div className="hero-art-caption"><span>NO. 01</span><span>雨季的站台</span></div>
          </div>
        </section>

        <section className="continuation-strip section-frame">
          <div className="strip-label"><span className="signal-dot" /> 你的閱讀航線</div>
          <div className="strip-progress">
            <div className="strip-progress-track"><span style={{ width: `${progressRatio * 100}%` }} /></div>
            <span>{Math.round(progressRatio * 100)}%</span>
          </div>
          <div className="strip-copy">上次讀到 <strong>第 {String(currentChapter.number).padStart(2, "0")} 章・{currentChapter.title}</strong></div>
          <Link className="strip-link" href={`/read/${novel.slug}/${currentChapter.slug}`}>回到那裡 <ArrowUpRight size={15} /></Link>
        </section>

        <section className="catalog-section section-frame" id="catalog">
          <div className="catalog-heading">
            <div>
              <p className="section-kicker">THE CATALOG / 作品目錄</p>
              <h2>目前只收錄一個故事，<br /><em>它正在長成。</em></h2>
            </div>
            <p className="catalog-intro">每個章節都是一個可以暫停的夜晚。你可以自由跳讀，也可以從第一頁開始，讓它按自己的速度抵達黎明。</p>
          </div>
          <div className="catalog-feature">
            <div className="catalog-cover-frame"><img src={novel.cover} alt="黎明編年史小說封面" /><span className="cover-stamp">連載中</span></div>
            <div className="catalog-details">
              <div className="detail-topline"><span>VOL. 01</span><span>{novel.updated} 更新</span></div>
              <h3>{novel.title}</h3>
              <p className="catalog-subtitle">{novel.subtitle}</p>
              <p className="catalog-description">{novel.description}</p>
              <div className="catalog-meta"><span><strong>{novel.chapters.length - 1}</strong> 已發布章節</span><span><Clock3 size={14} /> 約 47 分鐘</span><span><Sparkles size={14} /> 每兩週更新</span></div>
              <Link className="outline-action" href={`/novel/${novel.slug}`}>進入作品 <ArrowUpRight size={15} /></Link>
            </div>
            <div className="catalog-side-note"><span>01</span><span>THE FIRST<br />LANTERN</span></div>
          </div>
        </section>

        <section className="update-section section-frame">
          <div className="update-heading"><p className="section-kicker">LATEST SIGNAL / 最近更新</p><Link className="text-action" href={`/novel/${novel.slug}`}>全部章節 <ChevronRight size={15} /></Link></div>
          <div className="chapter-list">
            {novel.chapters.slice().reverse().slice(0, 3).map((chapter) => (
              <Link className={`chapter-row ${chapter.number === 5 ? "chapter-row--upcoming" : ""}`} href={chapter.number === 5 ? "#" : `/read/${novel.slug}/${chapter.slug}`} key={chapter.slug} onClick={(event) => chapter.number === 5 && event.preventDefault()}>
                <span className="chapter-number">{String(chapter.number).padStart(2, "0")}</span>
                <span className="chapter-title"><strong>{chapter.title}</strong><small>{chapter.summary}</small></span>
                <span className="chapter-date">{chapter.date}</span>
                <span className="chapter-arrow"><ArrowUpRight size={16} /></span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer section-frame"><span>© 2026 夜航書頁</span><span>THE STORY CONTINUES AFTER DARK.</span><button type="button" onClick={onSignIn}>登入以同步進度</button></footer>
    </div>
  );
}
