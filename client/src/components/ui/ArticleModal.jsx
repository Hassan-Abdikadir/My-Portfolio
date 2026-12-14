import { useEffect, useCallback, useState, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import {
  FiX, FiClock, FiCalendar, FiArrowLeft, FiArrowRight,
  FiBookOpen, FiCopy, FiCheck, FiList, FiShare2
} from 'react-icons/fi'
import './ArticleModal.css'

const CATEGORY_THEMES = {
  'System Architecture': { accent: '#14B8A6', accent2: '#38BDF8', label: 'SYS.ARCH' },
  'Data Engineering': { accent: '#10B981', accent2: '#2DD4BF', label: 'DATA.ENG' },
  'Web Security': { accent: '#F59E0B', accent2: '#FB7185', label: 'SEC.LAYER' },
  'Frontend Engineering': { accent: '#818CF8', accent2: '#38BDF8', label: 'FE.PERF' },
  DevOps: { accent: '#FB7185', accent2: '#F59E0B', label: 'CI/CD.OPS' },
  'AI & Integration': { accent: '#38BDF8', accent2: '#818CF8', label: 'AI.MODULE' },
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function formatInlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="art-inline-code">$1</code>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
}

/**
 * Smart line-by-line Markdown parser.
 * Properly separates ### / #### headings from paragraphs even when separated by a single newline,
 * extracts Table of Contents entries, and formats code blocks & bullet lists cleanly.
 */
function parseArticleBlocks(content = '') {
  if (!content) return { blocks: [], headings: [] }

  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  const headings = []

  let i = 0
  while (i < lines.length) {
    const rawLine = lines[i]
    const trimmed = rawLine.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code block ```lang
    if (trimmed.startsWith('```')) {
      const lang = trimmed.replace(/^```/, '').trim()
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1 // skip closing ```
      blocks.push({ type: 'code', lang: lang || 'code', code: codeLines.join('\n').trim() })
      continue
    }

    // H3 / H4 Headings (always isolated to their own single line!)
    if (trimmed.startsWith('#### ') || trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
      const level = trimmed.startsWith('#### ') ? 4 : 3
      const text = trimmed.replace(/^#{2,4}\s+/, '').trim()
      const id = `sec-${headings.length}`
      headings.push({ id, text, level })
      blocks.push({ type: 'heading', level, id, text })
      i += 1
      continue
    }

    // Bullet list items (- or •)
    if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      const items = []
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('• '))) {
        items.push(lines[i].trim().replace(/^[-•]\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'list', items })
      continue
    }

    // Regular paragraph — gather consecutive plain lines until blank line, heading, list, or code fence
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('• ')
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }

    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') })
    }
  }

  return { blocks, headings }
}

function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }).catch(() => {})
  }

  return (
    <div className="art-code-wrapper">
      <div className="art-code-topbar">
        <div className="art-code-dots">
          <span /><span /><span />
          <span className="art-code-lang">{lang}</span>
        </div>
        <button type="button" className="art-code-copy" onClick={handleCopy}>
          {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
        </button>
      </div>
      <pre className="art-code-block">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default function ArticleModal({ article, articles = [], onSelectArticle, onClose }) {
  const scrollRef = useRef(null)
  const [readProgress, setReadProgress] = useState(0)
  const [copiedLink, setCopiedLink] = useState(false)

  const currentIndex = articles.findIndex((a) => a.id === article?.id)
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null
  const nextArticle = currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null

  const { blocks, headings } = useMemo(
    () => parseArticleBlocks(article?.content || ''),
    [article?.content]
  )

  const handleClose = useCallback(() => {
    document.body.classList.remove('cv-viewer-open')
    onClose?.()
  }, [onClose])

  const switchArticle = useCallback(
    (target) => {
      if (!target) return
      if (onSelectArticle) {
        onSelectArticle(target)
      } else {
        window.dispatchEvent(new CustomEvent('openArticle', { detail: target }))
      }
      if (scrollRef.current) {
        scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' })
      }
      setReadProgress(0)
    },
    [onSelectArticle]
  )

  useEffect(() => {
    if (!article) return
    document.body.classList.add('cv-viewer-open')
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    setReadProgress(0)

    const onKey = (e) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft' && prevArticle) switchArticle(prevArticle)
      if (e.key === 'ArrowRight' && nextArticle) switchArticle(nextArticle)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('cv-viewer-open')
    }
  }, [article, handleClose, prevArticle, nextArticle, switchArticle])

  if (!article) return null

  const theme = CATEGORY_THEMES[article.category] || {
    accent: '#14B8A6',
    accent2: '#38BDF8',
    label: 'TECH.PAPER',
  }

  const handleScroll = (e) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll <= 0) {
      setReadProgress(100)
      return
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)))
  }

  const jumpToHeading = (id) => {
    const targetEl = scrollRef.current?.querySelector(`#${id}`)
    targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleShare = () => {
    const shareText = `${article.title} — by Hassan Abdikadir (${window.location.href})`
    navigator.clipboard?.writeText(shareText).then(() => {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 1800)
    }).catch(() => {})
  }

  const modal = (
    <div
      className="arm-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="arm-container"
        style={{ '--arm-accent': theme.accent, '--arm-accent-2': theme.accent2 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Live Reading Progress Bar */}
        <div className="arm-progress-track">
          <div className="arm-progress-fill" style={{ width: `${readProgress}%` }} />
        </div>

        {/* Clean Sticky Top Utility Bar */}
        <header className="arm-hud-bar">
          <div className="arm-hud-left">
            <span className="arm-hud-pill">
              <FiBookOpen /> {article.category}
            </span>
            <span className="arm-hud-meta">
              <FiClock /> {article.readTime}
            </span>
            <span className="arm-hud-meta arm-hide-sm">
              <FiCalendar /> {article.date}
            </span>
          </div>

          <div className="arm-hud-right">
            {articles.length > 0 && currentIndex >= 0 && (
              <span className="arm-article-counter">
                Paper {currentIndex + 1} / {articles.length}
              </span>
            )}
            <button type="button" className="arm-action-btn" onClick={handleShare} title="Copy article link">
              {copiedLink ? <><FiCheck /> Copied</> : <><FiShare2 /> Share</>}
            </button>
            <button type="button" className="arm-close-btn" onClick={handleClose} title="Close (Esc)" aria-label="Close">
              <FiX />
            </button>
          </div>
        </header>

        {/* Single Unified Smooth-Scrolling Editorial Workspace */}
        <div className="arm-scroll-area" ref={scrollRef} onScroll={handleScroll}>
          {/* Compact, High-Impact Editorial Title Header */}
          <div className="arm-editorial-header">
            <div className="arm-header-aura" aria-hidden="true" />
            <div className="arm-header-inner">
              <div className="arm-kicker">
                <span className="arm-kicker-dot" />
                {theme.label} • ENGINEERING PAPER
              </div>
              <h1 className="arm-title">{article.title}</h1>
              <p className="arm-snippet">{article.snippet}</p>

              {/* Author & Metadata Strip */}
              <div className="arm-author-strip">
                <div className="arm-author-card">
                  <img src="/hassan-profile.jpg" alt="Hassan Abdikadir" className="arm-author-avatar" />
                  <div>
                    <div className="arm-author-name">Hassan Abdikadir</div>
                    <div className="arm-author-role">Software Engineer • IT Manager at SomBill POS</div>
                  </div>
                </div>
                <div className="arm-meta-chips">
                  <span className="arm-meta-chip"><FiClock /> {article.readTime}</span>
                  <span className="arm-meta-chip"><FiCalendar /> {article.date}</span>
                  <span className="arm-meta-chip">{readProgress}% read</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Organized Reading Layout (Article Prose + Sticky Outline) */}
          <div className="arm-layout">
            <article className="arm-prose">
              {blocks.map((block, idx) => {
                if (block.type === 'heading') {
                  return block.level === 3 ? (
                    <h2 key={idx} id={block.id} className="art-h3">
                      {block.text}
                    </h2>
                  ) : (
                    <h3 key={idx} id={block.id} className="art-h4">
                      {block.text}
                    </h3>
                  )
                }
                if (block.type === 'code') {
                  return <CodeBlock key={idx} lang={block.lang} code={block.code} />
                }
                if (block.type === 'list') {
                  return (
                    <ul key={idx} className="art-list">
                      {block.items.map((item, j) => (
                        <li
                          key={j}
                          dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }}
                        />
                      ))}
                    </ul>
                  )
                }
                return (
                  <p
                    key={idx}
                    className="art-p"
                    dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(block.text) }}
                  />
                )
              })}

              {/* Prev / Next Article Navigation Cards */}
              <nav className="arm-nav-footer" aria-label="Article navigation">
                {prevArticle ? (
                  <button
                    type="button"
                    className="arm-nav-btn arm-nav-prev"
                    onClick={() => switchArticle(prevArticle)}
                  >
                    <span className="arm-nav-dir"><FiArrowLeft /> Previous Paper</span>
                    <strong>{prevArticle.title}</strong>
                  </button>
                ) : (
                  <div />
                )}

                {nextArticle ? (
                  <button
                    type="button"
                    className="arm-nav-btn arm-nav-next"
                    onClick={() => switchArticle(nextArticle)}
                  >
                    <span className="arm-nav-dir">Next Paper <FiArrowRight /></span>
                    <strong>{nextArticle.title}</strong>
                  </button>
                ) : (
                  <div />
                )}
              </nav>
            </article>

            {/* Right Sticky Outline / Table of Contents */}
            {headings.length > 0 && (
              <aside className="arm-toc" aria-label="Table of contents">
                <div className="arm-toc-card">
                  <div className="arm-toc-title">
                    <FiList /> ON THIS PAPER
                  </div>
                  <ul className="arm-toc-list">
                    {headings.map((h) => (
                      <li key={h.id} className={h.level === 4 ? 'sub' : ''}>
                        <button type="button" onClick={() => jumpToHeading(h.id)}>
                          {h.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
