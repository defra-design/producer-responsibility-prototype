/**
 * POM fix-packaging-data – one-thing-per-page correction flow.
 * Reads pomFixErrors from sessionStorage, builds radio form per step, updates CSV on submit.
 * Reference: GOV.UK file specification for packaging data from 2025.
 */
(function () {
  var STORAGE_KEY = 'pomUploadedCsvData'
  var FIX_ERRORS_KEY = 'pomFixErrors'

  var POM_FIX_OPTIONS = {
    organisation_size: [
      { value: 'S', text: 'S – Small' },
      { value: 'L', text: 'L – Large' }
    ],
    submission_period: [
      { value: '2025-H1', text: '2025-H1 – January to June 2025' },
      { value: '2025-H2', text: '2025-H2 – July to December 2025' },
      { value: '2025-P0', text: '2025-P0 – Full year 2025 (small producers only)' }
    ],
    packaging_activity: [
      { value: 'SO', text: 'SO – Supplied under your brand' },
      { value: 'PF', text: 'PF – Packed or filled as unbranded' },
      { value: 'IM', text: 'IM – Imported' },
      { value: 'SE', text: 'SE – Supplied as empty' },
      { value: 'HL', text: 'HL – Hired or loaned' },
      { value: 'OM', text: 'OM – Supplied through an online marketplace that you own' }
    ],
    packaging_type: [
      { value: 'HH', text: 'HH – Household packaging' },
      { value: 'NH', text: 'NH – Non-household packaging' },
      { value: 'CW', text: 'CW – Self-managed consumer waste' },
      { value: 'OW', text: 'OW – Self-managed organisation waste' },
      { value: 'PB', text: 'PB – Commonly ends up in public bins' },
      { value: 'RU', text: 'RU – Reusable packaging' },
      { value: 'HDC', text: 'HDC – Household drinks containers' },
      { value: 'NDC', text: 'NDC – Non-household drinks containers' },
      { value: 'SP', text: 'SP – Small organisation packaging – all' }
    ],
    packaging_class: [
      { value: 'P1', text: 'P1 – Primary packaging' },
      { value: 'P2', text: 'P2 – Secondary packaging' },
      { value: 'P3', text: 'P3 – Shipment packaging' },
      { value: 'P4', text: 'P4 – Tertiary packaging' },
      { value: 'P5', text: 'P5 – Non-primary reusable packaging' },
      { value: 'P6', text: 'P6 – Online marketplace total' },
      { value: 'O1', text: 'O1 – Self-managed consumer waste – all' },
      { value: 'O2', text: 'O2 – Organisation waste – origin' },
      { value: 'B1', text: 'B1 – Public bin' }
    ],
    packaging_material: [
      { value: 'AL', text: 'AL – Aluminium' },
      { value: 'FC', text: 'FC – Fibre composite' },
      { value: 'GL', text: 'GL – Glass' },
      { value: 'PC', text: 'PC – Paper or card' },
      { value: 'PL', text: 'PL – Plastic' },
      { value: 'ST', text: 'ST – Steel' },
      { value: 'WD', text: 'WD – Wood' },
      { value: 'OT', text: 'OT – Other' }
    ],
    from_country: [
      { value: 'EN', text: 'EN – England' },
      { value: 'NI', text: 'NI – Northern Ireland' },
      { value: 'SC', text: 'SC – Scotland' },
      { value: 'WS', text: 'WS – Wales' }
    ],
    to_country: [
      { value: 'EN', text: 'EN – England' },
      { value: 'NI', text: 'NI – Northern Ireland' },
      { value: 'SC', text: 'SC – Scotland' },
      { value: 'WS', text: 'WS – Wales' }
    ],
    ram_rag_rating: [
      { value: 'R', text: 'R – Red' },
      { value: 'A', text: 'A – Amber' },
      { value: 'G', text: 'G – Green' },
      { value: 'R-M', text: 'R-M – Red (medical)' },
      { value: 'A-M', text: 'A-M – Amber (medical)' },
      { value: 'G-M', text: 'G-M – Green (medical)' }
    ]
  }

  function getStoredFixErrors () {
    try {
      var raw = sessionStorage.getItem(FIX_ERRORS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  }

  function getStoredCsv () {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : { headers: [], rows: [], filename: '' }
    } catch (e) {
      return { headers: [], rows: [], filename: '' }
    }
  }

  function setStoredCsv (data) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (e) {}
  }

  function getPomJourneyBase () {
    var path = window.location.pathname || ''
    var versionMatch = path.match(/^(\/v1-0-\d+\/producer\/report-packaging)/)
    if (versionMatch) {
      return versionMatch[1]
    }
    if (path.indexOf('/3r/pom/file-upload/v2') === 0) {
      return '/3r/pom/file-upload/v2'
    }
    if (path.indexOf('/3r/pom/file-upload') === 0) {
      return '/3r/pom/file-upload'
    }
    return '/3r/pom'
  }

  function getBasePath () {
    var path = (window.location.pathname || '').replace(/\/$/, '')
    return path.replace(/\/[1-3]$/, '') || getPomJourneyBase() + '/fix-packaging-data'
  }

  function renderForm (container, step) {
    var errors = getStoredFixErrors()
    var error = errors[step - 1]
    if (!error) {
      container.innerHTML = '<p class="govuk-body">No error to fix for this step. <a class="govuk-link" href="' + getPomJourneyBase() + '/check-packaging-data">Return to check your packaging data</a>.</p>'
      return
    }
    // Always show kg for weight field (never tonnes). Use "weight in kg" without brackets for GOV.UK style.
    if (error.headerKey === 'packaging_material_weight') {
      error.headerLabel = 'weight in kg'
      // Ensure prototype always shows 15O0 (not 0O) as the incorrect value for the fix step
      if ((error.currentValue || '').trim() === '0O') error.currentValue = '15O0'
    }
    var basePath = getBasePath()
    var legend = 'Correct ' + error.headerLabel + ' for ' + error.typeLabel
    var currentVal = (error.currentValue || '').trim()
    var nextStep = step < 3 ? step + 1 : null
    var action = nextStep ? basePath + '/' + nextStep : getPomJourneyBase() + '/check-packaging-data'

    if (error.headerKey === 'packaging_material_weight') {
      var weightInputId = 'pom-fix-weight'
      var weightHintId = 'pom-fix-weight-hint'
      container.innerHTML =
        '<form id="pom-fix-form" class="govuk-!-margin-top-6" method="get" action="' + escapeHtml(action) + '">' +
        '<input type="hidden" name="pom-fix-step" value="' + step + '">' +
        (error.errorMessage ? '<p class="govuk-body govuk-!-margin-bottom-4"><strong>Error:</strong> ' + escapeHtml(error.errorMessage) + '. Row ' + (error.rowIndex + 1) + ', ' + escapeHtml(error.headerLabel) + '.</p>' : '') +
        '<div class="govuk-form-group">' +
        '<label class="govuk-label govuk-label--m" for="' + weightInputId + '">' + escapeHtml(legend) + '</label>' +
        '<div id="' + weightHintId + '" class="govuk-hint">Current value: ' + escapeHtml(currentVal || 'empty') + '. Enter the weight in whole kilograms.</div>' +
        '<div class="govuk-input__wrapper">' +
        '<input class="govuk-input govuk-input--width-10" id="' + weightInputId + '" name="pom-fix-value" type="text" inputmode="numeric" spellcheck="false" value="" aria-describedby="' + weightHintId + '">' +
        '<div class="govuk-input__suffix" aria-hidden="true">kg</div>' +
        '</div>' +
        '</div>' +
        '<button type="submit" class="govuk-button">Save and continue</button>' +
        '</form>'
    } else {
      var options = POM_FIX_OPTIONS[error.headerKey]
      if (!options || options.length === 0) {
        container.innerHTML = '<p class="govuk-body">This field cannot be corrected here. <a class="govuk-link" href="' + getPomJourneyBase() + '/check-packaging-data">Return to check your packaging data</a>.</p>'
        return
      }
      var radios = options.map(function (opt) {
        var id = 'pom-fix-value-' + opt.value.replace(/[^a-z0-9-]/gi, '-')
        var checked = (opt.value === currentVal) ? ' checked' : ''
        return '<div class="govuk-radios__item">' +
          '<input class="govuk-radios__input" id="' + id + '" name="pom-fix-value" type="radio" value="' + escapeHtml(opt.value) + '"' + checked + '>' +
          '<label class="govuk-label govuk-radios__label" for="' + id + '">' + escapeHtml(opt.text) + '</label>' +
          '</div>'
      }).join('')
      container.innerHTML =
        '<form id="pom-fix-form" class="govuk-!-margin-top-6" method="get" action="' + escapeHtml(action) + '">' +
        '<input type="hidden" name="pom-fix-step" value="' + step + '">' +
        (error.errorMessage ? '<p class="govuk-body govuk-!-margin-bottom-4"><strong>Error:</strong> ' + escapeHtml(error.errorMessage) + '. Row ' + (error.rowIndex + 1) + ', ' + escapeHtml(error.headerLabel) + '.</p>' : '') +
        '<div class="govuk-form-group">' +
        '<fieldset class="govuk-fieldset">' +
        '<legend class="govuk-fieldset__legend govuk-fieldset__legend--m">' + escapeHtml(legend) + '</legend>' +
        '<p class="govuk-body">Current value: <strong>' + escapeHtml(currentVal || 'empty') + '</strong></p>' +
        '<div class="govuk-radios" data-module="govuk-radios">' + radios + '</div>' +
        '</fieldset>' +
        '</div>' +
        '<button type="submit" class="govuk-button">Save and continue</button>' +
        '</form>'
    }

    var form = document.getElementById('pom-fix-form')
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        var newValue
        if (error.headerKey === 'packaging_material_weight') {
          var weightInput = form.querySelector('input[name="pom-fix-value"]')
          newValue = weightInput ? String(weightInput.value).trim() : ''
          if (newValue === '' || isNaN(Number(newValue)) || Number(newValue) < 0) return
          newValue = String(Math.floor(Number(newValue)))
        } else {
          var selected = form.querySelector('input[name="pom-fix-value"]:checked')
          if (!selected) return
          newValue = selected.value
        }
        var data = getStoredCsv()
        if (data.rows && data.rows[error.rowIndex] && error.headerIndex !== undefined) {
          data.rows[error.rowIndex][error.headerIndex] = newValue
          setStoredCsv(data)
        }
        if (nextStep) {
          window.location.href = basePath + '/' + nextStep
        } else {
          window.location.href = getPomJourneyBase() + '/check-packaging-data'
        }
      })
    }
  }

  function escapeHtml (s) {
    if (s === undefined || s === null) return ''
    var str = String(s)
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function init () {
    var container = document.getElementById('pom-fix-container')
    if (!container) return
    var step = parseInt(container.getAttribute('data-step'), 10)
    if (step < 1 || step > 3) {
      container.innerHTML = '<p class="govuk-body"><a class="govuk-link" href="' + getPomJourneyBase() + '/check-packaging-data">Return to check your packaging data</a>.</p>'
      return
    }
    renderForm(container, step)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
