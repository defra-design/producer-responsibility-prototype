/**
 * Regulator service – RPD (Report Packaging Data).
 * Accessible behaviour for tables, filters, and regulator UI (GOV.UK Service Standard).
 */
(function () {
  'use strict'

  var REGULATOR_SCOPE = '[data-regulator]'

  function ready (fn) {
    if (document.readyState !== 'loading') {
      fn()
    } else {
      document.addEventListener('DOMContentLoaded', fn)
    }
  }

  /**
   * Live region for filter/sort announcements (screen readers).
   */
  function announce (message) {
    var el = document.getElementById('regulator-announcer')
    if (!el) {
      el = document.createElement('div')
      el.id = 'regulator-announcer'
      el.setAttribute('aria-live', 'polite')
      el.setAttribute('aria-atomic', 'true')
      el.className = 'govuk-visually-hidden'
      document.body.appendChild(el)
    }
    el.textContent = ''
    setTimeout(function () {
      el.textContent = message
    }, 100)
  }

  /**
   * Filter table rows by search term (accessible: updates live region).
   */
  function initTableFilter () {
    var form = document.querySelector(REGULATOR_SCOPE + ' form[data-regulator-filter]')
    var table = form && document.querySelector(REGULATOR_SCOPE + ' table[data-regulator-table]')
    if (!form || !table) return

    var input = form.querySelector('input[type="search"], input[name="q"]')
    var rows = table.querySelectorAll('tbody tr')
    var visibleCount = rows.length

    function updateVisibility () {
      var q = (input && input.value) ? input.value.trim().toLowerCase() : ''
      var count = 0
      rows.forEach(function (tr) {
        var text = tr.textContent.toLowerCase()
        var show = !q || text.indexOf(q) !== -1
        tr.style.display = show ? '' : 'none'
        tr.setAttribute('aria-hidden', show ? 'false' : 'true')
        if (show) count++
      })
      visibleCount = count
      announce('Table filtered. ' + count + ' row' + (count === 1 ? '' : 's') + ' shown.')
    }

    if (input) {
      input.addEventListener('input', updateVisibility)
      input.addEventListener('change', updateVisibility)
    }
  }

  /**
   * Ensure data tables have accessible captions and scope (GOV.UK).
   */
  function ensureTableAccessibility () {
    document.querySelectorAll(REGULATOR_SCOPE + ' table.govuk-table').forEach(function (table) {
      if (!table.getAttribute('aria-describedby') && table.id) {
        var caption = table.querySelector('caption')
        if (caption && !caption.id) caption.id = table.id + '-caption'
      }
    })
  }

  /**
   * Skip link for "Skip to results" when there is a long filter form.
   */
  function initSkipLink () {
    var skip = document.querySelector(REGULATOR_SCOPE + ' [data-regulator-skip-to-results]')
    var target = skip && document.getElementById(skip.getAttribute('href') && skip.getAttribute('href').slice(1))
    if (skip && target) {
      skip.addEventListener('click', function (e) {
        e.preventDefault()
        target.setAttribute('tabindex', '-1')
        target.focus()
      })
    }
  }

  ready(function () {
    if (!document.querySelector(REGULATOR_SCOPE)) return
    initTableFilter()
    ensureTableAccessibility()
    initSkipLink()
  })
})()
