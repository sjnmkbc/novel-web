/**
 * Style direction: 夜航書頁 — global routing keeps a dark editorial shell while
 * pages provide their own reading rhythm. Supabase auth is intentionally a future seam;
 * visitor reading and LocalStorage progress work before account setup.
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import NovelDetail from "./pages/NovelDetail";
import NotFound from "./pages/NotFound";
import Reader from "./pages/Reader";

function SignInNotice({ onClose }: { onClose: () => void }) {
  return (
    <div className="signin-notice" role="dialog" aria-modal="true" aria-labelledby="signin-notice-title">
      <div className="signin-notice-card">
        <span className="section-kicker">SYNC / 閱讀同步</span>
        <h2 id="signin-notice-title">把書籤帶到下一個裝置。</h2>
        <p>登入功能會在連接 Supabase Auth 後啟用。現在的閱讀進度已先保存在這個瀏覽器，不會阻擋你閱讀。</p>
        <button type="button" className="primary-action" onClick={onClose}>知道了</button>
      </div>
    </div>
  );
}

function Router() {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [location] = useLocation();
  const openSignIn = () => setNoticeOpen(true);
  const routePath = location.split("?")[0];
  const novelMatch = routePath.match(/^\/novel\/([^/]+)$/);
  const readerMatch = routePath.match(/^\/read\/([^/]+)\/([^/]+)$/);

  let page = <NotFound />;
  if (routePath === "/") {
    page = <Home onSignIn={openSignIn} />;
  } else if (novelMatch) {
    page = <NovelDetail onSignIn={openSignIn} />;
  } else if (readerMatch) {
    page = <Reader chapterSlug={readerMatch[2]} onSignIn={openSignIn} />;
  }

  return (
    <>
      {page}
      {noticeOpen && <button className="signin-notice-backdrop" type="button" aria-label="關閉登入提示" onClick={() => setNoticeOpen(false)} />}
      {noticeOpen && <SignInNotice onClose={() => setNoticeOpen(false)} />}
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
