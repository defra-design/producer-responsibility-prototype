//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const path = require('path')
const express = require('express')
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Logging session data 
 
 router.use((req, res, next) => { 
 const log = { 
 method: req.method, 
 url: req.originalUrl, 
 data: req.session.data 
 } 
 console.log(JSON.stringify(log, null, 2)) 

 next() 
 })

// Add your routes here

// Parse JSON bodies (prototype settings toggle posts application/json)
router.use(express.json())

// Serve static files (images etc.) from the SD views directory
router.use('/SD', express.static(path.join(__dirname, 'views/SD')));

// Userflow diagrams: built into app/assets/flows/, served at /public/flows/<slug>.html.
// /flows lists every diagram grouped by prototype version; /flows/:version filters to one.
const fs = require('fs')

const FLOW_VERSION_ORDER = ['v1-0-1', 'v1-0-0', 'v2', '3r']
const FLOW_VERSION_LABELS = {
  'v1-0-1': 'v1.0.1',
  'v1-0-0': 'v1.0.0',
  'v2': 'v2',
  '3r': '3r',
  other: 'Other'
}

function collectFlowUrls (node, urls) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    node.forEach(item => collectFlowUrls(item, urls))
    return
  }
  if (typeof node.url === 'string') urls.push(node.url)
  if (typeof node.goto === 'string') urls.push(node.goto)
  Object.values(node).forEach(value => collectFlowUrls(value, urls))
}

function detectFlowVersion (manifest) {
  if (typeof manifest.version === 'string' && manifest.version) return manifest.version
  const urls = []
  collectFlowUrls(manifest, urls)
  for (const url of urls) {
    const match = String(url).match(/^\/(v[\d.-]+|3r)(?=\/|\?|$)/)
    if (match) return match[1]
  }
  return 'other'
}

function loadFlows () {
  const flowsDir = path.join(__dirname, 'assets/flows')
  let flows = []
  try {
    flows = fs.readdirSync(flowsDir)
      .filter(f => f.endsWith('.flow.json'))
      .map(f => {
        try {
          const j = JSON.parse(fs.readFileSync(path.join(flowsDir, f), 'utf8'))
          return {
            slug: j.slug || f.replace('.flow.json', ''),
            title: j.title || j.slug || f,
            description: j.description || '',
            date: j.date || '',
            version: detectFlowVersion(j),
            scenarios: (j.scenarios || []).map(s => ({ name: s.name, steps: (s.steps || []).length }))
          }
        } catch (e) { return null }
      })
      .filter(Boolean)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  } catch (e) {}
  return flows
}

function flowsGroupedByVersion (flows) {
  const byVersion = {}
  flows.forEach(flow => {
    const key = flow.version || 'other'
    if (!byVersion[key]) byVersion[key] = []
    byVersion[key].push(flow)
  })
  const orderedKeys = FLOW_VERSION_ORDER.filter(key => byVersion[key] && byVersion[key].length)
  Object.keys(byVersion)
    .filter(key => !FLOW_VERSION_ORDER.includes(key))
    .sort()
    .forEach(key => orderedKeys.push(key))
  return orderedKeys.map(key => ({
    id: key,
    title: FLOW_VERSION_LABELS[key] || key,
    flows: byVersion[key]
  }))
}

function renderFlowsIndex (req, res, versionFilter) {
  const allFlows = loadFlows()
  const flows = versionFilter
    ? allFlows.filter(flow => flow.version === versionFilter)
    : allFlows
  const sections = flowsGroupedByVersion(flows)
  const versionLabel = versionFilter
    ? (FLOW_VERSION_LABELS[versionFilter] || versionFilter)
    : null
  res.render('flows/index', {
    flows,
    sections,
    versionFilter: versionFilter || null,
    versionLabel
  })
}

router.get('/flows', (req, res) => {
  renderFlowsIndex(req, res, null)
})

router.get('/flows/:version', (req, res) => {
  const version = req.params.version
  const known = new Set([...FLOW_VERSION_ORDER, 'other'])
  const allFlows = loadFlows()
  allFlows.forEach(flow => known.add(flow.version))
  if (!known.has(version)) {
    return res.status(404).render('flows/index', {
      flows: [],
      sections: [],
      versionFilter: version,
      versionLabel: version,
      notFound: true
    })
  }
  renderFlowsIndex(req, res, version)
})

// Mount version-specific routers with path prefixes
router.use('/v2', require("./routes/v2.js"));
router.use('/v1-0-0', require("./routes/v1-0-0.js"));
router.use('/v1-0-1', require("./routes/v1-0-1.js"));
router.use('/testing', require("./routes/testing.js"));
router.use('/3r', require("./routes/3r.js"));

// DEFRA ID — ReEx registration prototype (registration details + approved person)
router.use('/defra-id', require("./routes/defra-id.js"));


require("./routes/csoc.js");
