const fs = require('fs')
const https = require('https')
const path = require('path')
const Papa = require('papaparse')

const version = 'testing'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

/** How long to reuse the downloaded + parsed register before re-fetching Defra (ms). */
const REGISTER_CACHE_MS = 24 * 60 * 60 * 1000

/**
 * Live public register CSV (Defra “download this report” URL).
 * Override with env PUBLIC_REGISTER_PRODUCERS_URL when a newer snapshot is published.
 * Prefer bundled snapshot in app/data (copy from Defra) via PUBLIC_REGISTER_PRODUCERS_PATH or default file below.
 */
var producerRegisterCsvUrl =
  process.env.PUBLIC_REGISTER_PRODUCERS_URL ||
  'https://report-packaging-data.defra.gov.uk/public-register/report' +
  '?fileName=2026/Public_Register_Producers_23_April_2026.csv&type=public-register-producers'

var bundledRegisterCsvPath = path.join(__dirname, '../data/Public_Register_Producers_23_April_2026.csv')

/** In-memory cache: raw CSV + parsed rows, refreshed at most every REGISTER_CACHE_MS. */
var registerCache = {
  csvText: null,
  metaLines: null,
  rows: null,
  fetchedAt: 0,
  urlKey: null
}

/** In-flight single fetch+parse so concurrent requests share one upstream download. */
var registerLoadPromise = null

function stripCsvPreamble (text) {
  var lines = text.split(/\r?\n/)
  var i = lines.findIndex(function (l) {
    return l.indexOf('Organisation name,') === 0
  })
  if (i === -1) throw new Error('Could not find CSV header row')
  return { metaLines: lines.slice(0, i), body: lines.slice(i).join('\n') }
}

/** One register row per unique subsidiary ID, else per unique organisation ID (no duplicate keys). */
function registerEntityKey (row) {
  var sub = String(row['Subsidiary ID'] == null ? '' : row['Subsidiary ID']).trim()
  if (sub) return 'S:' + sub
  var org = String(row['Organisation ID'] == null ? '' : row['Organisation ID']).trim()
  if (org) return 'O:' + org
  return null
}

function dedupeRegisterRows (rows) {
  var seen = new Set()
  var out = []
  for (var i = 0; i < rows.length; i++) {
    var k = registerEntityKey(rows[i])
    if (!k || seen.has(k)) continue
    seen.add(k)
    out.push(rows[i])
  }
  return out
}

function parseRegisterCsv (text) {
  var prep = stripCsvPreamble(text)
  var parsed = Papa.parse(prep.body, { header: true, skipEmptyLines: 'greedy' })
  if (parsed.errors && parsed.errors.length) {
    console.warn('Papa.parse warnings:', parsed.errors.slice(0, 5))
  }
  return { metaLines: prep.metaLines, rows: dedupeRegisterRows(parsed.data) }
}

function resolveRegisterSourceKey () {
  var envPath = process.env.PUBLIC_REGISTER_PRODUCERS_PATH
  if (envPath && fs.existsSync(envPath)) {
    return 'file:' + envPath + ':' + fs.statSync(envPath).mtimeMs
  }
  if (fs.existsSync(bundledRegisterCsvPath)) {
    return 'file:' + bundledRegisterCsvPath + ':' + fs.statSync(bundledRegisterCsvPath).mtimeMs
  }
  return 'url:' + producerRegisterCsvUrl
}

function loadRegisterCsvText () {
  var envPath = process.env.PUBLIC_REGISTER_PRODUCERS_PATH
  if (envPath && fs.existsSync(envPath)) {
    return Promise.resolve(fs.readFileSync(envPath, 'utf8'))
  }
  if (fs.existsSync(bundledRegisterCsvPath)) {
    return Promise.resolve(fs.readFileSync(bundledRegisterCsvPath, 'utf8'))
  }
  return downloadRegisterCsvFromUpstream()
}

function downloadRegisterCsvFromUpstream () {
  return new Promise(function (resolve, reject) {
    var upstreamUrl = new URL(producerRegisterCsvUrl)
    var upstreamOptions = {
      hostname: upstreamUrl.hostname,
      path: upstreamUrl.pathname + upstreamUrl.search,
      headers: {
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache'
      }
    }
    var chunks = []
    https
      .get(upstreamOptions, function (upstream) {
        if (upstream.statusCode !== 200) {
          upstream.resume()
          reject(new Error('Upstream returned ' + upstream.statusCode))
          return
        }
        upstream.on('data', function (c) {
          chunks.push(c)
        })
        upstream.on('end', function () {
          resolve(Buffer.concat(chunks).toString('utf8'))
        })
      })
      .on('error', function (err) {
        reject(err)
      })
  })
}

function ensureRegisterCached () {
  var urlKey = resolveRegisterSourceKey()
  var now = Date.now()
  if (
    registerCache.rows &&
    registerCache.urlKey === urlKey &&
    now - registerCache.fetchedAt < REGISTER_CACHE_MS
  ) {
    return Promise.resolve(registerCache)
  }
  if (registerLoadPromise) {
    return registerLoadPromise
  }
  registerLoadPromise = loadRegisterCsvText()
    .then(function (text) {
      var parsed = parseRegisterCsv(text)
      registerCache = {
        csvText: text,
        metaLines: parsed.metaLines,
        rows: parsed.rows,
        fetchedAt: Date.now(),
        urlKey: urlKey
      }
      return registerCache
    })
    .finally(function () {
      registerLoadPromise = null
    })
  return registerLoadPromise
}

// Add your routes here

router.get('/epr-producer-public-register', function (request, response) {
  return response.render('testing/epr-producer-public-register', {
    publicRegisterCsvUrl: producerRegisterCsvUrl,
    producerRegisterJsonUrl: '/testing/producer-register-json'
  })
})

/** Pre-parsed register JSON (24h server cache). Browser can cache same URL for up to 24h. */
router.get('/producer-register-json', function (request, response) {
  ensureRegisterCached()
    .then(function (c) {
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.setHeader('Cache-Control', 'public, max-age=86400')
      response.json({
        metaLines: c.metaLines,
        rows: c.rows,
        cachedAt: new Date(c.fetchedAt).toISOString(),
        cacheTtlHours: 24
      })
    })
    .catch(function (err) {
      console.error(err)
      response.status(502).json({ error: 'Could not load or parse public register' })
    })
})

/** Raw CSV from the same 24h cache (optional download / legacy). */
router.get('/producer-register-csv-proxy', function (request, response) {
  ensureRegisterCached()
    .then(function (c) {
      response.setHeader('Content-Type', 'text/csv; charset=utf-8')
      response.setHeader('Cache-Control', 'public, max-age=86400')
      response.send(c.csvText)
    })
    .catch(function () {
      response.status(502).send('Could not fetch public register')
    })
})

// Helper function to check if validation is enabled
function isValidationEnabled(request) {
    return request.session.data['errorValidation'] === 'on'
}

// Handle payment method selection from how-to-pay page
router.post('/pay-form', function(request, response) {
    var howToPay = request.session.data['howToPay']
    
    // Validation: check if a radio option was selected (only if validation is enabled)
    if (isValidationEnabled(request) && !howToPay) {
        request.session.data['howToPayError'] = true
        return response.redirect(`/${version}/registration/how-to-pay`)
    }
    
    // Clear any previous error
    request.session.data['howToPayError'] = false
    
    if (howToPay === "transfer") {
        request.session.data['howToPay'] = ''
        return response.redirect(`/${version}/registration/pay-bank-transfer`)
    }
    if (howToPay === "online") {
        request.session.data['howToPay'] = ''
        return response.redirect(`/${version}/registration/pay-online`)
    }
    // Default to pay by phone
    request.session.data['howToPay'] = ''
    return response.redirect(`/${version}/registration/pay-by-phone`)
})

// Handle submit organisation files decision from summary-of-uploads page
router.post('/submit-org-files', function(request, response) {
    var submitOrgFiles = request.session.data['submitOrgFiles']
    
    // Validation: check if a radio option was selected (only if validation is enabled)
    if (isValidationEnabled(request) && !submitOrgFiles) {
        // Store error in session and redirect back
        request.session.data['submitOrgFilesError'] = true
        return response.redirect(`/${version}/registration/summary-of-uploads`)
    }
    
    // Clear any previous error
    request.session.data['submitOrgFilesError'] = false
    
    if (submitOrgFiles === "yes") {
        request.session.data['submitOrgFiles'] = ''
        return response.redirect(`/${version}/registration/declaration`)
    }

    if (submitOrgFiles === "no") {
        request.session.data['submitOrgFiles'] = ''
        return response.redirect(`/${version}/registration/task-list`)
    }
})

module.exports = router
