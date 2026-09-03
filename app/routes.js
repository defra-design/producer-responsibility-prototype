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

// Serve the built userflow diagrams as STATIC files. They are large pre-rendered
// HTML with embedded base64 screenshots; rendering them through Nunjucks reads and
// compiles the whole file into memory on every request, which OOMs the Heroku dyno
// on the bigger flows. `extensions: ['html']` lets /userflow-diagram/flows/<slug>
// resolve to <slug>.html without the extension.
router.use('/userflow-diagram/flows', express.static(
  path.join(__dirname, 'views/userflow-diagram/flows'),
  { extensions: ['html'] }
));

// Userflow diagrams index — lists every captured flow (reads flows/*.flow.json)
const fs = require('fs')
router.get(['/userflow-diagram', '/userflow-diagram/'], (req, res) => {
  const flowsDir = path.join(__dirname, 'views/userflow-diagram/flows')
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
            intro: j.intro || '',
            date: j.date || '',
            scenarios: (j.scenarios || []).map(s => ({ name: s.name, steps: (s.steps || []).length }))
          }
        } catch (e) { return null }
      })
      .filter(Boolean)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  } catch (e) {}
  res.render('userflow-diagram/index', { flows })
})

// Mount version-specific routers with path prefixes
router.use('/v2', require("./routes/v2.js"));
router.use('/testing', require("./routes/testing.js"));
router.use('/3r', require("./routes/3r.js"));

// DEFRA ID — ReEx registration prototype (registration details + approved person)
router.use('/defra-id', require("./routes/defra-id.js"));


require("./routes/csoc.js");
