const root = document.documentElement
root.classList.add('js')
root.lang = navigator.language.startsWith('ko') ? 'ko' : 'en'
try {
  const saved = localStorage.getItem('language')
  if (saved === 'ko' || saved === 'en') root.lang = saved
} catch { /* The page also works with browser storage disabled. */ }

const localize = (en, ko) => root.lang === 'ko' ? ko : en

document.addEventListener('DOMContentLoaded', () => {
  const language = document.querySelector('.language')
  const toggle = document.querySelector('.toggle')
  const nav = document.querySelector('#navigation')
  language.hidden = toggle.hidden = false
  language.addEventListener('click', () => {
    root.lang = localize('ko', 'en')
    try { localStorage.setItem('language', root.lang) } catch {}
    document.dispatchEvent(new Event('languagechange'))
  })

  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    nav.classList.toggle('open', open)
  }
  toggle.addEventListener('click', event => {
    const opening = !nav.classList.contains('open')
    menu(opening)
    if (opening && !event.detail) nav.querySelector('a').focus()
  })
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) menu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      menu(false)
      toggle.focus()
    }
  })
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.masthead')) menu(false)
  })
  window.addEventListener('pageshow', () => menu(false))

  const copy = document.querySelector('.copy-mail')
  if (copy && navigator.clipboard) {
    const email = copy.previousElementSibling
    const status = copy.nextElementSibling
    let timeout
    copy.hidden = false
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email.textContent)
        status.textContent = localize('Email copied', '이메일 주소를 복사했습니다')
        copy.classList.add('done')
      } catch {
        window.getSelection().selectAllChildren(email)
        status.textContent = localize('Select Copy to copy the address', '선택한 주소를 복사해 주세요')
      }
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        copy.classList.remove('done')
        status.textContent = ''
      }, 2000)
    })
  }

  const links = Array.from(document.querySelectorAll('.contents a'))
  if (!links.length) return
  const groups = links.map(link => document.querySelector(link.hash))

  function currentSection() {
    let current = groups.findIndex(group => !group.hidden)
    const threshold = document.querySelector('.masthead').offsetHeight + 55
    groups.forEach((group, index) => {
      if (!group.hidden && group.getBoundingClientRect().top <= threshold) current = index
    })
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  document.addEventListener('scroll', currentSection, { passive: true })
  window.addEventListener('resize', currentSection)
  currentSection()

  const input = document.getElementById('filter')
  if (!input) return
  const feedback = document.getElementById('feedback')
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[-‐–—]/g, ' ')
  const entries = Array.from(document.querySelectorAll('.papers li'), li => ({
    li, text: normalize(li.textContent)
  }))
  input.parentElement.hidden = false

  function filter() {
    input.placeholder = localize('Title, author or year', '제목, 저자, 연도 검색')
    const words = normalize(input.value).split(/\s+/).filter(Boolean)
    let count = 0
    for (const { li, text } of entries) {
      li.hidden = !words.every(word => text.includes(word))
      if (!li.hidden) count++
    }
    groups.forEach((group, index) => {
      links[index].hidden = group.hidden = !group.querySelector('li:not([hidden])')
    })
    feedback.textContent = words.length ? localize(count + (count === 1 ? ' result' : ' results'), '검색 결과 ' + count + '건') : ''
    document.querySelector('.no-results').hidden = count > 0
    currentSection()
  }
  input.addEventListener('input', () => {
    filter()
    if (window.location.hash) history.replaceState(null, '', location.pathname + location.search)
    const layout = document.querySelector('.layout')
    if (layout.getBoundingClientRect().top < 0) layout.scrollIntoView()
  })
  document.addEventListener('languagechange', filter)
  window.addEventListener('pageshow', filter)
  filter()
})
