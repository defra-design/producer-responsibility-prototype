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

// Userflow diagrams: built by the prototype-diagrams plugin into app/assets/flows/,
// served statically at /public/flows/<slug>.html. This landing page lists them all
// (reads each flows/*.flow.json manifest).
const fs = require('fs')
router.get('/flows', (req, res) => {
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
            scenarios: (j.scenarios || []).map(s => ({ name: s.name, steps: (s.steps || []).length }))
          }
        } catch (e) { return null }
      })
      .filter(Boolean)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  } catch (e) {}
  res.render('flows/index', { flows })
})

// Mount version-specific routers with path prefixes
router.use('/v2', require("./routes/v2.js"));
router.use('/v1-0-0', require("./routes/v1-0-0.js"));
router.use('/testing', require("./routes/testing.js"));
router.use('/3r', require("./routes/3r.js"));
router.use('/toolbox', require("./routes/toolbox.js"));

// DEFRA ID — ReEx registration prototype (registration details + approved person)
router.use('/defra-id', require("./routes/defra-id.js"));


require("./routes/csoc.js");
