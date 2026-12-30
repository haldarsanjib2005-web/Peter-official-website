(() => {
  const cfg = window.PETER_SITE_CONFIG || {};
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const frame = document.getElementById("video-frame");
  if (frame && cfg.introVideoId) {
    frame.innerHTML = '<iframe title="Peter AI introduction video" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(cfg.introVideoId) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
  }
  const list = document.getElementById("notice-list");
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  if (list) {
    const items = Array.isArray(cfg.notices) ? cfg.notices : [];
    list.innerHTML = items.length ? items.map(n => '<article class="notice"><div class="notice-date">' + escapeHtml(n.date || "") + '</div><div><h3>' + escapeHtml(n.title || "Update") + '</h3><p>' + escapeHtml(n.message || "") + '</p></div><span class="notice-tag">' + escapeHtml(n.type || "Update") + '</span></article>').join("") : '<div class="empty">No announcements yet. Please check back soon.</div>';
  }
  if (cfg.downloadUrl) {
    document.querySelectorAll('a[href$="/releases"]').forEach(a => { a.href = cfg.downloadUrl; });
  }
})();