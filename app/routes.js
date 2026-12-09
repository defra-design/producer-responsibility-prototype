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

// Human labels for setup radios captured in flow manifests (v1-0-1 listing bullets).
const FLOW_PARAM_LABELS = {
  'report-packaging-state': {
    'deadline-passed': 'Deadline passed',
    'awaiting-submission': 'Awaiting submission',
    'awaiting-resubmission': 'Awaiting resubmission',
    'awaiting-payment': 'Awaiting payment',
    'awaiting-decision': 'Awaiting decision',
    'rejected-no-resubmit': 'Rejected by regulator (resubmission not required)',
    'rejected-resubmit': 'Rejected by regulator (resubmission required)',
    approved: 'Approved by regulator'
  },
  organisation: {
    'small-producer': 'Small producer',
    'large-producer': 'Large producer',
    'compliance-scheme': 'Compliance scheme'
  },
  'user-type': {
    producer: 'Producer',
    'compliance-scheme': 'Compliance scheme'
  },
  'user-role': {
    'basic-team-member': 'Basic team member',
    'delegated-person': 'Delegated person',
    'approved-person': 'Approved person'
  },
  'home-page-variant': {
    overdue: 'Overdue home',
    'happy-path': 'Happy path home',
    minimal: 'Minimal home',
    epr: 'EPR home',
    'epr-2': 'EPR 2 home',
    'epr-submissions': 'EPR submissions home'
  },
  'pom-status': {
    none: 'No submission yet',
    accepted: 'Accepted by regulator',
    rejected: 'Rejected by regulator'
  }
}

function parametersFromSetup (setup) {
  if (!Array.isArray(setup)) return []
  const labels = []
  const seen = new Set()
  setup.forEach(action => {
    if (!action || typeof action.check !== 'string') return
    const match = action.check.match(/input\[name=["']([^"']+)["']\]\[value=["']([^"']+)["']\]/)
    if (!match) return
    const [, name, value] = match
    const map = FLOW_PARAM_LABELS[name]
    if (!map || !Object.prototype.hasOwnProperty.call(map, value)) return
    const label = map[value]
    if (!label || seen.has(label)) return
    seen.add(label)
    labels.push(label)
  })
  return labels
}

function scenarioParameters (scenario) {
  const firstStep = Array.isArray(scenario.steps) ? scenario.steps[0] : null
  return parametersFromSetup(firstStep && firstStep.setup)
}

function sharedParameters (scenarios) {
  if (!scenarios.length) return []
  const first = scenarios[0].parameters || []
  if (!first.length) return []
  const shared = first.filter(label =>
    scenarios.every(scenario => (scenario.parameters || []).includes(label))
  )
  return shared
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
          const scenarios = (j.scenarios || []).map(s => ({
            name: s.name,
            steps: (s.steps || []).length,
            parameters: scenarioParameters(s)
          }))
          return {
            slug: j.slug || f.replace('.flow.json', ''),
            title: j.title || j.slug || f,
            description: j.description || '',
            date: j.date || '',
            version: detectFlowVersion(j),
            parameters: sharedParameters(scenarios),
            scenarios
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
