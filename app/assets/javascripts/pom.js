/**
 * POM (Packaging data) – upload CSV handling and check page table rendering.
 * - On packaging-report-upload: read file client-side, parse CSV, store in sessionStorage, redirect to loading.
 * - On check-packaging-data: use data from sessionStorage (uploaded CSV or default, with any corrections from the fix flow). If none, load default CSV then render.
 */
(function () {
  var STORAGE_KEY = 'pomUploadedCsvData'
  var UPLOAD_TIMESTAMP_KEY = 'pomLastUploadTimestamp'
  var DEFAULT_ORG_ID = '120478'
  var DEFAULT_CSV_PATH = '/3r/pom/default-packaging-data.csv'

  function getPomJourneyBase () {
    var path = window.location.pathname || ''
    // Replatforming versions: /v1-0-0, /v1-0-1, …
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

  // v1-0-1 renamed the loading screen; earlier journeys still use loading-pom.
  function getLoadingPageHref () {
    var base = getPomJourneyBase()
    if (base.indexOf('/v1-0-1/') === 0) {
      return base + '/checking-packaging-data-file'
    }
    return base + '/loading-pom'
  }

  /**
   * Parse CSV text into { headers: string[], rows: string[][] }
   * Handles \n and \r\n, simple comma split (no quoted commas).
   */
  function parseCsv (text) {
    if (!text || typeof text !== 'string') return { headers: [], rows: [] }
    var lines = text.split(/\r?\n/).filter(function (line) { return line.length > 0 })
    if (lines.length === 0) return { headers: [], rows: [] }
    var headers = lines[0].split(',').map(function (h) { return h.trim() })
    var rows = []
    for (var i = 1; i < lines.length; i++) {
      rows.push(lines[i].split(',').map(function (c) { return c.trim() }))
    }
    return { headers: headers, rows: rows }
  }

  /**
   * Format a cell value for display (e.g. add number formatting). Empty values show "No data".
   * For organisation_id column, empty values show DEFAULT_ORG_ID instead.
   * For submission_period column, empty values show 2025-H2 (Large) or 2025-P0 (Small) based on organisation_size in the same row.
   */
  function formatCell (value, headerKey, row, headers) {
    var isEmpty = value === undefined || value === null || String(value).trim() === ''
    if (headerKey === 'organisation_id' && isEmpty) return DEFAULT_ORG_ID
    if (headerKey === 'submission_period' && isEmpty && row && headers) {
      var orgSizeIdx = headers.indexOf('organisation_size')
      if (orgSizeIdx !== -1) {
        var sizeVal = String((row[orgSizeIdx] || '')).trim().toLowerCase()
        if (sizeVal === 'l' || sizeVal === 'large') return '2025-H2'
        if (sizeVal === 's' || sizeVal === 'small') return '2025-P0'
      }
    }
    if (isEmpty) return 'No data'
    var v = String(value).trim()
    var n = parseInt(v, 10)
    if (!isNaN(n) && String(n) === v) return v.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return v
  }

  /**
   * Human-friendly column name (e.g. packaging_material_weight -> Weight (kg)).
   */
  function headerLabel (key) {
    var labels = {
      organisation_id: 'Organisation ID',
      subsidiary_id: 'Subsidiary ID',
      organisation_size: 'Organisation size',
      submission_period: 'Submission period',
      packaging_activity: 'Packaging activity',
      packaging_type: 'Packaging type',
      packaging_class: 'Packaging class',
      packaging_material: 'Packaging material',
      packaging_material_subtype: 'Packaging material subtype',
      from_country: 'From country',
      to_country: 'To country',
      packaging_material_weight: 'Weight (kg)',
      packaging_material_units: 'Units',
      transitional_packaging_units: 'Transitional units',
      ram_rag_rating: 'RAM RAG rating'
    }
    return labels[key] || key.replace(/_/g, ' ')
  }

  function formatUploadTimestamp (date) {
    if (!date || isNaN(date.getTime())) return null
    var day = date.getDate()
    var month = date.toLocaleString('en-GB', { month: 'long' })
    var year = date.getFullYear()
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var period = hours >= 12 ? 'pm' : 'am'
    hours = hours % 12
    if (hours === 0) hours = 12
    var minutesStr = minutes < 10 ? '0' + minutes : String(minutes)
    return {
      text: day + ' ' + month + ' ' + year + ', ' + hours + ':' + minutesStr + period,
      iso: date.toISOString()
    }
  }

  function storeLastUploadTimestamp (date) {
    var when = date || new Date()
    try {
      sessionStorage.setItem(UPLOAD_TIMESTAMP_KEY, when.toISOString())
    } catch (e) {}
    return when
  }

  function applyLastUploadTimestamps () {
    var els = document.querySelectorAll('.dynamic-upload-timestamp')
    if (!els.length) return
    var raw = null
    try {
      raw = sessionStorage.getItem(UPLOAD_TIMESTAMP_KEY)
    } catch (e) {}
    if (!raw) {
      try {
        var stored = sessionStorage.getItem(STORAGE_KEY)
        if (stored) {
          var data = JSON.parse(stored)
          raw = data && data.uploadedAt
        }
      } catch (e) {}
    }
    if (!raw) return
    var formatted = formatUploadTimestamp(new Date(raw))
    if (!formatted) return
    els.forEach(function (el) {
      el.textContent = formatted.text
      el.setAttribute('datetime', formatted.iso)
    })
  }

  function getFileInput (form) {
    return form.querySelector('input[type="file"][name="packaging-report-file"]')
  }

  function initUploadForm () {
    var form = document.getElementById('packaging-report-upload-form')
    var fileInput = form && getFileInput(form)
    if (!form || !fileInput) return

    if (window.location.search.indexOf('uploadAgain=1') !== -1) {
      try {
        sessionStorage.setItem('pomRedirectAfterUpload', 'check-packaging-data')
      } catch (e) {}
    }
    if (window.location.search.indexOf('fromErrors=1') !== -1) {
      try {
        sessionStorage.setItem('pomRedirectAfterUpload', 'summary-of-uploads')
      } catch (e) {}
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var file = fileInput.files && fileInput.files[0]
      var formGroup = fileInput.closest('.govuk-form-group')
      var err = formGroup && formGroup.querySelector('#packaging-report-file-error')

      function useCsvText (text, filename) {
        var parsed = parseCsv(text)
        var uploadedAt = storeLastUploadTimestamp(new Date())
        parsed.filename = filename || ''
        parsed.uploadedAt = uploadedAt.toISOString()
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed))
        } catch (e) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ headers: [], rows: [], filename: '', uploadedAt: uploadedAt.toISOString() }))
        }
        window.location.href = getLoadingPageHref()
      }

      if (!file) {
        formGroup && formGroup.classList.remove('govuk-form-group--error')
        if (err) err.style.display = 'none'
        fetch('/3r/pom/default-packaging-data.csv')
          .then(function (res) { return res.text() })
          .then(function (text) {
            useCsvText(text, '2025-packaging-data.csv')
          })
          .catch(function () {
            if (formGroup) formGroup.classList.add('govuk-form-group--error')
            if (err) {
              err.textContent = 'Select a CSV file to upload'
              err.style.display = 'block'
            } else if (formGroup) {
              var p = document.createElement('p')
              p.id = 'packaging-report-file-error'
              p.className = 'govuk-error-message'
              p.setAttribute('role', 'alert')
              p.innerHTML = '<span class="govuk-visually-hidden">Error:</span> Select a CSV file to upload'
              fileInput.parentNode.insertBefore(p, fileInput)
            }
          })
        return
      }
      formGroup && formGroup.classList.remove('govuk-form-group--error')
      if (err) err.style.display = 'none'

      var reader = new FileReader()
      reader.onload = function (ev) {
        var text = ev.target && ev.target.result
        useCsvText(text, file.name || '')
      }
      reader.onerror = function () {
        window.location.href = getLoadingPageHref()
      }
      reader.readAsText(file, 'UTF-8')
    })
  }

  function renderCheckPageTable () {
    var container = document.getElementById('pom-uploaded-data-container')
    var rowCountEl = document.getElementById('pom-row-count')
    var transposedContainer = document.getElementById('pom-uploaded-data-transposed-container')
    if (!container && !transposedContainer) return

    // Always read latest from sessionStorage so corrected values from fix-packaging-data flow are shown
    var stored
    try {
      stored = sessionStorage.getItem(STORAGE_KEY)
    } catch (e) {
      stored = null
    }

    var data = { headers: [], rows: [], filename: '' }
    if (stored) {
      try {
        data = JSON.parse(stored)
      } catch (e) {}
    }

    var headers = data.headers || []
    var rows = data.rows || []
    var filename = (data.filename || '').trim() || 'Packaging data from uploaded CSV'
    var filenamePlaceholder = document.getElementById('pom-csv-filename-placeholder')
    if (filenamePlaceholder) filenamePlaceholder.textContent = (data.filename || '').trim() || 'your file'
    var rowCount = rows.length

    if (rowCountEl) {
      rowCountEl.textContent = rowCount === 1
        ? 'Your file contained 1 row of packaging data.'
        : 'Your file contained ' + rowCount + ' rows of packaging data.'
    }

    if (headers.length === 0 && rows.length === 0) {
      var uploadHref = getPomJourneyBase() + '/packaging-report-upload'
      if (container) container.innerHTML = '<p class="govuk-body">No data to display. <a class="govuk-link" href="' + uploadHref + '">Upload a CSV file</a> to see your packaging data here.</p>'
      if (transposedContainer) transposedContainer.innerHTML = '<p class="govuk-body">No data to display. <a class="govuk-link" href="' + uploadHref + '">Upload a CSV file</a> to see your packaging data here.</p>'
      return
    }

    var captionText = filename.replace(/</g, '&lt;').replace(/>/g, '&gt;')

    var isErrorPage = !!document.getElementById('pom-error-version')
    // First table (only if container exists and not error page - error page builds it after corruption)
    if (container && !isErrorPage) {
      var theadCells = headers.map(function (h) {
        return '<th scope="col" class="govuk-table__header">' + headerLabel(h) + '</th>'
      }).join('')
      var thead = '<thead class="govuk-table__head"><tr class="govuk-table__row">' + theadCells + '</tr></thead>'
      var tbodyRows = rows.map(function (row) {
        var cells = headers.map(function (h, i) {
          var val = row[i] !== undefined ? row[i] : ''
          return '<td class="govuk-table__cell">' + formatCell(val, h, row, headers) + '</td>'
        }).join('')
        return '<tr class="govuk-table__row">' + cells + '</tr>'
      }).join('')
      var tbody = '<tbody class="govuk-table__body">' + tbodyRows + '</tbody>'
      container.innerHTML =
        '<div class="govuk-body" style="overflow-x: auto;">' +
        '<table class="govuk-table">' +
        '<caption class="govuk-table__caption govuk-heading-m">' + captionText + '</caption>' +
        thead + tbody +
        '</table></div>'
    }

    // Transposed table: headings vertical (first column), values horizontal (one column per data row)
    if (transposedContainer && headers.length > 0) {
      var thFirst = '<th scope="col" class="govuk-table__header">Field</th>'
      var thRest = rows.map(function (_, idx) {
        return '<th scope="col" class="govuk-table__header">Item ' + (idx + 1) + '</th>'
      }).join('')
      var transposedThead = '<thead class="govuk-table__head"><tr class="govuk-table__row">' + thFirst + thRest + '</tr></thead>'
      var transposedBodyRows = headers.map(function (h, i) {
        var labelCell = '<th scope="row" class="govuk-table__header">' + headerLabel(h) + '</th>'
        var valueCells = rows.map(function (row) {
          var val = row[i] !== undefined ? row[i] : ''
          return '<td class="govuk-table__cell">' + formatCell(val, h, row, headers) + '</td>'
        }).join('')
        return '<tr class="govuk-table__row">' + labelCell + valueCells + '</tr>'
      }).join('')
      var transposedTbody = '<tbody class="govuk-table__body">' + transposedBodyRows + '</tbody>'
      var hideFilenameCaption = !!document.getElementById('pom-check-confirm-page')
      var transposedCaptionBar = isErrorPage
        ? '<div class="govuk-table__caption-bar" style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;"><span class="govuk-table__caption govuk-heading-m" style="margin: 0;">' + captionText + '</span><a href="#" class="govuk-link govuk-body pom-flip-table" data-view="rows">Show columns as rows</a></div>'
        : (hideFilenameCaption ? '' : '<caption class="govuk-table__caption govuk-heading-m">' + captionText + '</caption>')
      var transposedTableContent = isErrorPage
        ? transposedCaptionBar + '<table class="govuk-table"><caption class="govuk-visually-hidden">' + captionText + '</caption>' + transposedThead + transposedTbody + '</table>'
        : '<table class="govuk-table">' + transposedCaptionBar + transposedThead + transposedTbody + '</table>'
      transposedContainer.innerHTML =
        '<div class="govuk-body" style="overflow-x: auto;">' +
        transposedTableContent +
        '</div>'
    } else if (transposedContainer && (headers.length === 0 || rows.length === 0)) {
      transposedContainer.innerHTML = '<p class="govuk-body">No data to display.</p>'
    }

    // Error version: only Packaging type, Packaging class, Packaging material, Weight (kg), RAM RAG rating
    // Corrupt each chosen value by one character so it fails validation but is correctable in the fix flow
    var ERROR_HEADERS = ['packaging_type', 'packaging_class', 'packaging_material', 'packaging_material_weight', 'ram_rag_rating']
    function corruptValue (val, headerKey) {
      var s = (val === undefined || val === null) ? '' : String(val).trim()
      if (headerKey === 'packaging_material_weight') {
        return '15O0'
      }
      if (s.length === 0) return 'X'
      var idx = Math.floor(Math.random() * s.length)
      var ch = s.charAt(idx)
      var replacement = (ch === 'X' || ch === 'x') ? 'Z' : 'X'
      return s.slice(0, idx) + replacement + s.slice(idx + 1)
    }
    if (document.getElementById('pom-error-version') && transposedContainer) {
      var table = transposedContainer.querySelector('table')
      if (table) {
        var tbody = table.querySelector('tbody')
        var allCells = tbody ? tbody.querySelectorAll('td') : []
        var valueCells = []
        for (var c = 0; c < allCells.length; c++) {
          var td = allCells[c]
          var tr = td.closest('tr')
          var headerIndex = tr ? Array.prototype.indexOf.call(tbody.rows, tr) : -1
          var rowIndex = td.cellIndex - 1
          if (headerIndex < 0 || rowIndex < 0) continue
          var headerKey = headers[headerIndex]
          if (ERROR_HEADERS.indexOf(headerKey) === -1) continue
          var txt = (td.textContent || '').trim()
          if (txt && txt !== 'No data') valueCells.push({ cell: td, headerIndex: headerIndex, rowIndex: rowIndex })
        }
        // One error per item (row), in item order
        var byItem = {}
        valueCells.forEach(function (c) {
          if (!byItem[c.rowIndex]) byItem[c.rowIndex] = []
          byItem[c.rowIndex].push(c)
        })
        var itemIndices = Object.keys(byItem).map(Number).sort(function (a, b) { return a - b }).slice(0, 3)
        var picked = itemIndices.map(function (rowIdx) {
          var cells = byItem[rowIdx]
          return cells[Math.floor(Math.random() * cells.length)]
        })
        var maxErrors = 3
        var errorIds = ['error-cell-1', 'error-cell-2', 'error-cell-3']
        var pomFixErrors = []
        for (var p = 0; p < picked.length; p++) {
          var item = picked[p]
          var cell = item.cell
          var headerKey = headers[item.headerIndex]
          var currentValue = (rows[item.rowIndex] && rows[item.rowIndex][item.headerIndex] !== undefined) ? String(rows[item.rowIndex][item.headerIndex]).trim() : ''
          var corruptedValue = corruptValue(currentValue, headerKey)
          rows[item.rowIndex][item.headerIndex] = corruptedValue
          cell.textContent = headerKey === 'packaging_material_weight' ? corruptedValue : corruptedValue
          cell.id = errorIds[p]
          cell.setAttribute('tabindex', '-1')
          cell.setAttribute('aria-describedby', 'error-link-' + (p + 1))
          cell.classList.add('pom-cell--error')
          var tr = cell.closest('tr')
          var fieldTh = tr ? tr.querySelector('th') : null
          var fieldName = fieldTh ? (fieldTh.textContent || '').trim() : 'Field'
          var itemNum = item.rowIndex + 1
          var link = document.querySelector('a[href="#' + errorIds[p] + '"]')
          if (link) {
            link.id = 'error-link-' + (p + 1)
            link.textContent = 'Item ' + itemNum + ': ' + fieldName + ' has an error '
          }
          pomFixErrors.push({
            headerKey: headerKey,
            headerLabel: headerLabel(headerKey),
            rowIndex: item.rowIndex,
            typeLabel: 'Item ' + (item.rowIndex + 1),
            currentValue: corruptedValue,
            headerIndex: item.headerIndex
          })
        }
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ headers: headers, rows: rows, filename: data.filename || '' }))
          sessionStorage.setItem('pomFixErrors', JSON.stringify(pomFixErrors))
        } catch (e) {}
        for (var e = picked.length; e < maxErrors; e++) {
          var extraLink = document.querySelector('a[href="#error-cell-' + (e + 1) + '"]')
          if (extraLink) {
            var li = extraLink.closest('li')
            if (li) li.style.display = 'none'
          }
        }
        var alertDiv = document.querySelector('#pom-error-summary [role="alert"]')
        if (alertDiv) {
          alertDiv.setAttribute('aria-labelledby', 'pom-error-summary-title')
          alertDiv.setAttribute('aria-atomic', 'true')
        }
        // Build normal (fields as columns) table for flip view, with corrupted data and error highlighting
        if (container) {
          var theadCellsErr = headers.map(function (h) {
            return '<th scope="col" class="govuk-table__header">' + headerLabel(h) + '</th>'
          }).join('')
          var theadErr = '<thead class="govuk-table__head"><tr class="govuk-table__row">' + theadCellsErr + '</tr></thead>'
          var tbodyRowsErr = rows.map(function (row, rowIdx) {
            var cells = headers.map(function (h, headerIdx) {
              var val = row[headerIdx] !== undefined ? row[headerIdx] : ''
              var cellContent = formatCell(val, h, row, headers)
              var isErrorCell = false
              var errorCellId = ''
              var errorLinkId = ''
              for (var errIdx = 0; errIdx < pomFixErrors.length; errIdx++) {
                var err = pomFixErrors[errIdx]
                if (err.rowIndex === rowIdx && err.headerIndex === headerIdx) {
                  isErrorCell = true
                  errorCellId = 'error-cell-' + (errIdx + 1)
                  errorLinkId = 'error-link-' + (errIdx + 1)
                  break
                }
              }
              var tdClass = 'govuk-table__cell' + (isErrorCell ? ' pom-cell--error' : '')
              var tdAttrs = isErrorCell ? ' id="' + errorCellId + '" tabindex="-1" aria-describedby="' + errorLinkId + '"' : ''
              return '<td class="' + tdClass + '"' + tdAttrs + '>' + cellContent + '</td>'
            }).join('')
            return '<tr class="govuk-table__row">' + cells + '</tr>'
          }).join('')
          var tbodyErr = '<tbody class="govuk-table__body">' + tbodyRowsErr + '</tbody>'
          var flippedCaptionBar = '<div class="govuk-table__caption-bar" style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;"><span class="govuk-table__caption govuk-heading-m" style="margin: 0;">' + captionText + '</span><a href="#" class="govuk-link govuk-body pom-flip-table" data-view="columns">Show rows as columns</a></div>'
          container.innerHTML =
            flippedCaptionBar +
            '<div class="govuk-body" style="overflow-x: auto;">' +
            '<table class="govuk-table">' +
            '<caption class="govuk-table__caption govuk-visually-hidden">' + captionText + '</caption>' +
            theadErr + tbodyErr +
            '</table></div>'
          // Show items as rows (normal table) on load; hide transposed so error anchors target visible table
          stripErrorCellIds(transposedContainer)
          transposedContainer.style.display = 'none'
          transposedContainer.setAttribute('aria-hidden', 'true')
          container.style.display = 'block'
          container.removeAttribute('aria-hidden')
        }
      }
    }
  }

  function stripErrorCellIds (parentEl) {
    if (!parentEl) return
    var cells = parentEl.querySelectorAll('.pom-cell--error[id^="error-cell-"]')
    cells.forEach(function (cell) {
      cell.removeAttribute('id')
      cell.removeAttribute('tabindex')
      cell.removeAttribute('aria-describedby')
    })
  }

  function restoreTransposedErrorCellIds (transposedContainer) {
    if (!transposedContainer) return
    var cells = transposedContainer.querySelectorAll('.pom-cell--error')
    cells.forEach(function (cell, idx) {
      cell.id = 'error-cell-' + (idx + 1)
      cell.setAttribute('tabindex', '-1')
      cell.setAttribute('aria-describedby', 'error-link-' + (idx + 1))
    })
  }

  function initFlipTable () {
    document.addEventListener('click', function (e) {
      var link = e.target && e.target.closest && e.target.closest('.pom-flip-table')
      if (!link) return
      e.preventDefault()
      var transposedContainer = document.getElementById('pom-uploaded-data-transposed-container')
      var container = document.getElementById('pom-uploaded-data-container')
      if (!transposedContainer || !container) return
      var view = link.getAttribute('data-view')
      if (view === 'rows') {
        stripErrorCellIds(transposedContainer)
        transposedContainer.style.display = 'none'
        transposedContainer.setAttribute('aria-hidden', 'true')
        container.style.display = 'block'
        container.removeAttribute('aria-hidden')
      } else {
        stripErrorCellIds(container)
        container.style.display = 'none'
        container.setAttribute('aria-hidden', 'true')
        transposedContainer.style.display = 'block'
        transposedContainer.removeAttribute('aria-hidden')
        restoreTransposedErrorCellIds(transposedContainer)
      }
    })
  }

  function init () {
    initUploadForm()
    var transposedContainer = document.getElementById('pom-uploaded-data-transposed-container')
    var checkPage = document.getElementById('pom-check-confirm-page')
    var hasStored = false
    try {
      hasStored = !!sessionStorage.getItem(STORAGE_KEY)
    } catch (e) {}
    if (checkPage && transposedContainer && !hasStored) {
      fetch(DEFAULT_CSV_PATH)
        .then(function (res) { return res.text() })
        .then(function (text) {
          var parsed = parseCsv(text)
          parsed.filename = '2025-packaging-data.csv'
          try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed))
          } catch (e) {}
          renderCheckPageTable()
        })
        .catch(function () {
          renderCheckPageTable()
        })
    } else {
      renderCheckPageTable()
    }
    initFlipTable()
    applyLastUploadTimestamps()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
