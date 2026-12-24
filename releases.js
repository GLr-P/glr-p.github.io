// Points each download at the newest release file and shows its version. If GitHub can't be reached, the built-in links still work.
const KEEP = 60 * 60 * 1000
async function latest(repo) {
  const key = 'release:' + repo
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved && Date.now() - saved.at < KEEP) return saved
  } catch {}
  const res = await fetch(`https://api.github.com/repos/GLr-P/${repo}/releases/latest`)
  if (!res.ok) throw new Error(res.status)
  const r = await res.json()
  const out = { at: Date.now(), tag: r.tag_name, files: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })) }
  try { localStorage.setItem(key, JSON.stringify(out)) } catch {}
  return out
}
const repos = new Set([...document.querySelectorAll('[data-repo]')].map((e) => e.dataset.repo))
for (const repo of repos) {
  latest(repo).then((r) => {
    for (const a of document.querySelectorAll(`[data-repo="${repo}"]`)) {
      const file = r.files.find((f) => f.name.endsWith(a.dataset.asset))
      if (!file) continue
      a.href = file.url
      const info = document.querySelector(`[data-info="${repo}"]`)
      if (info) info.textContent = `${r.tag} · ${Math.round(file.size / 1e6)} MB`
    }
  }).catch(() => {})
}
