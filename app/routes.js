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

// Mount version-specific routers with path prefixes
router.use('/v2', require("./routes/v2.js"));
router.use('/testing', require("./routes/testing.js"));
router.use('/3r', require("./routes/3r.js"));

// DEFRA ID — ReEx registration prototype (registration details + approved person)
router.use('/defra-id', require("./routes/defra-id.js"));


require("./routes/csoc.js");
