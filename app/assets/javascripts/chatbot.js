/**
 * Simple help chatbot for the 3r prototype.
 * Shows predefined answers for common EPR/packaging questions.
 * Chatbot toggle (main index): 'off' = hidden; 'on' or unset = visible.
 */
(function () {
  function run () {
    var widget = document.getElementById('chatbot-widget')
    if (!widget) return
    if (typeof localStorage === 'undefined' || localStorage.getItem('hideChatbot') === 'off') {
      widget.style.display = 'none'
      return
    }
    initChatbot()
  }
  function initChatbot () {
  var widget = document.getElementById('chatbot-widget')
  if (!widget) return
  var RESPONSES = {
    'report': 'You can report packaging data by uploading a CSV file from the Report your packaging data section, or by creating a new report step by step. The file must match the required format – see the guidance on the upload page.',
    'register': 'Organisations that supply packaging to the UK market, import and discard packaging in the UK, or act as a compliance scheme may need to register for EPR for packaging. Use the "Check if you need to register" tool on GOV.UK for your situation.',
    'format': 'Your packaging data file must be a CSV with columns such as organisation_id, subsidiary_id, organisation_size, submission_period, packaging_activity, packaging_type, packaging_class, packaging_material, and weight/units. Download the example file from the upload page for the exact format.',
    'fixPackagingMaterial': 'Enter a material code in the packaging_material column. Allowed values are: AL (Aluminium), FC (Fibre composite), GL (Glass), PC (Paper or card), PL (Plastic), ST (Steel), WD (Wood), OT (Other).',
    'fixPackagingWeight': 'Enter a whole number in kilograms in the packaging_material_weight column. Do not include units, commas or letters – for example, enter 1000 for 1,000 kg.',
    'fixPackagingActivity': 'Enter an activity code in the packaging_activity column. Allowed values are: SO (Supplied under your brand), PF (Packed or filled as unbranded), IM (Imported), SE (Supplied as empty), HL (Hired or loaned), OM (Supplied through an online marketplace that you own).',
    'default': 'Thanks for your message. This is a prototype chatbot. For full guidance, see the links on this service or go to GOV.UK and search for "EPR packaging". If you have a specific question about reporting or registration, try one of the suggested topics above.'
  }

  var pageFixResponses = []
  var fixResponsesEl = document.getElementById('chatbot-fix-responses')
  if (fixResponsesEl) {
    try {
      pageFixResponses = JSON.parse(fixResponsesEl.textContent)
    } catch (e) {}
  }

  function getFixResponse (text) {
    var query = (text || '').trim().toLowerCase()
    if (query.indexOf('how do i fix') === -1) return null

    for (var i = 0; i < pageFixResponses.length; i++) {
      var error = pageFixResponses[i]
      if (!error || !error.message) continue
      var suggestion = ('How do I fix ' + error.message + '?').toLowerCase()
      if (query === suggestion || query.indexOf(error.message.toLowerCase()) !== -1) {
        if (error.summary && error.answer) return error.summary + ' ' + error.answer
        return error.answer || null
      }
    }

    if (query.indexOf('packaging material') !== -1) return RESPONSES.fixPackagingMaterial
    if (query.indexOf('packaging weight') !== -1 || query.indexOf('must be a number') !== -1) return RESPONSES.fixPackagingWeight
    if (query.indexOf('packaging activity') !== -1) return RESPONSES.fixPackagingActivity
    return null
  }

  function getResponse (text) {
    var fixResponse = getFixResponse(text)
    if (fixResponse) return fixResponse

    var t = (text || '').toLowerCase()
    if (t.indexOf('how do i fix') !== -1) return RESPONSES.default
    if (t.indexOf('report') !== -1 || t.indexOf('packaging data') !== -1) return RESPONSES.report
    if (t.indexOf('register') !== -1 || t.indexOf('who need') !== -1) return RESPONSES.register
    if (t.indexOf('format') !== -1 || t.indexOf('csv') !== -1 || t.indexOf('file') !== -1) return RESPONSES.format
    return RESPONSES.default
  }

  function getSuggestionAnswer (btn) {
    if (!btn) return null
    return btn.getAttribute('data-answer') || null
  }

  function rebuildPageSuggestions () {
    var suggestions = document.getElementById('chatbot-suggestions')
    var responsesEl = document.getElementById('chatbot-fix-responses')
    if (!suggestions || !responsesEl) return

    var fixResponses = []
    try {
      fixResponses = JSON.parse(responsesEl.textContent)
    } catch (e) {}

    if (!fixResponses.length) return

    suggestions.innerHTML = ''
    fixResponses.forEach(function (error) {
      var query = 'How do I fix ' + error.message + '?'
      var btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'chatbot-widget__suggestion'
      btn.setAttribute('data-query', query)
      if (error.summary && error.answer) btn.setAttribute('data-answer', error.summary + ' ' + error.answer)
      else if (error.answer) btn.setAttribute('data-answer', error.answer)
      btn.textContent = query
      suggestions.appendChild(btn)
    })
  }

  function positionChatbot () {
    var toggle = document.getElementById('chatbot-toggle')
    if (!widget || !toggle) return

    widget.style.right = '24px'

    var anchor = document.querySelector('.govuk-breadcrumbs') ||
      document.querySelector('.govuk-back-link') ||
      document.querySelector('main .govuk-heading-xl, main .govuk-heading-l')

    if (!anchor) {
      widget.style.top = '120px'
      return
    }

    var anchorRect = anchor.getBoundingClientRect()
    var toggleHeight = toggle.offsetHeight
    var top = anchorRect.top + ((anchorRect.height - toggleHeight) / 2)

    widget.style.top = Math.max(top + 30, 8) + 'px'
  }

  function addMessage (container, text, isUser) {
    var div = document.createElement('div')
    div.className = 'chatbot-widget__message chatbot-widget__message--' + (isUser ? 'user' : 'bot')
    var p = document.createElement('p')
    p.textContent = text
    div.appendChild(p)
    container.appendChild(div)
    container.scrollTop = container.scrollHeight
  }

  function openPanel () {
    var panel = document.getElementById('chatbot-panel')
    var widget = document.getElementById('chatbot-widget')
    if (panel && widget) {
      panel.classList.add('open')
      widget.setAttribute('aria-hidden', 'false')
      document.getElementById('chatbot-input').focus()
    }
  }

  function closePanel () {
    var panel = document.getElementById('chatbot-panel')
    var widget = document.getElementById('chatbot-widget')
    if (panel && widget) {
      panel.classList.remove('open')
      widget.setAttribute('aria-hidden', 'true')
    }
  }

  function handleSubmit (e) {
    e.preventDefault()
    var input = document.getElementById('chatbot-input')
    var messages = document.getElementById('chatbot-messages')
    var text = (input && input.value) ? input.value.trim() : ''
    if (!text || !messages) return
    addMessage(messages, text, true)
    input.value = ''
    setTimeout(function () {
      addMessage(messages, getResponse(text), false)
    }, 400)
  }

  function init () {
    var toggle = document.getElementById('chatbot-toggle')
    var closeBtn = document.getElementById('chatbot-close')
    var form = document.getElementById('chatbot-form')
    var suggestions = document.getElementById('chatbot-suggestions')

    if (toggle) toggle.addEventListener('click', openPanel)
    if (closeBtn) closeBtn.addEventListener('click', closePanel)
    if (form) form.addEventListener('submit', handleSubmit)

    if (suggestions) {
      suggestions.addEventListener('click', function (e) {
        var btn = e.target.closest('.chatbot-widget__suggestion')
        if (!btn) return
        var query = btn.getAttribute('data-query')
        if (query) {
          var messages = document.getElementById('chatbot-messages')
          if (messages) {
            var answer = getSuggestionAnswer(btn) || getResponse(query)
            addMessage(messages, query, true)
            setTimeout(function () {
              addMessage(messages, answer, false)
            }, 400)
          }
        }
      })
    }

    rebuildPageSuggestions()
    positionChatbot()
    window.addEventListener('resize', positionChatbot)
  }
  init()
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run)
  } else {
    run()
  }
})()
