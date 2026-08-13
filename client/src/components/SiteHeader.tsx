/**
 * Style direction: 夜航書頁 — editorial navigation stays quiet and structural.
 * Keep action labels specific, preserve focus rings, and use amber only for active intent.
 */

import { Bookmark, LogIn, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import BrandMark from "./BrandMark";

type SiteHeaderProps = {
  onSignIn: () => void;
  reader?: boolean;
};

export default function SiteHeader({ onSignIn, reader = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header ${reader ? "site-header--reader" : ""}`}>
      <BrandMark />
      <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label="主要導覽">
        <Link href="/">作品目錄</Link>
        <Link href="/novel/dawn-chronicle">黎明編年史</Link>
        <button type="button" className="nav-action" onClick={onSignIn}>
          <LogIn size={15} aria-hidden="true" />
          登入同步
        </button>
      </nav>
      <div className="header-actions">
        <button type="button" className="icon-button" aria-label="我的書籤（即將推出）" onClick={onSignIn}>
          <Bookmark size={17} aria-hidden="true" />
        </button>
        <button type="button" className="mobile-menu-button" aria-label={menuOpen ? "關閉選單" : "開啟選單"} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
