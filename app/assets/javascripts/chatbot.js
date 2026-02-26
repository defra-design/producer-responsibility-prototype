/**
 * Simple help chatbot for the 3r prototype.
 * Shows predefined answers for common EPR/packaging questions.
 * Chatbot toggle (on main index): 'on' = visible, 'off' = hidden. We run after DOM ready so the widget exists.
 */
(function () {
  function run () {
    var widget = document.getElementById('chatbot-widget')
    if (!widget) return
    if (typeof localStorage !== 'undefined' && (localStorage.getItem('hideChatbot') === 'off' || localStorage.getItem('hideChatbot') === null)) {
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
    'default': 'Thanks for your message. This is a prototype chatbot. For full guidance, see the links on this service or go to GOV.UK and search for "EPR packaging". If you have a specific question about reporting or registration, try one of the suggested topics above.'
  }

  function getResponse (text) {
    var t = (text || '').toLowerCase()
    if (t.indexOf('report') !== -1 || t.indexOf('packaging data') !== -1) return RESPONSES.report
    if (t.indexOf('register') !== -1 || t.indexOf('who need') !== -1) return RESPONSES.register
    if (t.indexOf('format') !== -1 || t.indexOf('csv') !== -1 || t.indexOf('file') !== -1) return RESPONSES.format
    return RESPONSES.default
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
            addMessage(messages, query, true)
            setTimeout(function () {
              addMessage(messages, getResponse(query), false)
            }, 400)
          }
        }
      })
    }
  }
  init()
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run)
  } else {
    run()
  }
})()
