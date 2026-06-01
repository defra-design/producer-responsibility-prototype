const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

router.use('/csoc', (req, res, next) => {
  const d = req.session.data
  d['csoc-organisation-type']  = d['csoc-organisation-type']  || 'direct-producer'
  d['csoc-met-status']         = d['csoc-met-status']         || 'met'
  d['csoc-user-type']          = d['csoc-user-type']          || 'approved-person'
  d['csoc-submission-state']   = d['csoc-submission-state']   || 'not-submitted'
  d['csoc-reg43-met']          = d['csoc-reg43-met']          || 'yes'

  const isDP   = d['csoc-organisation-type'] === 'direct-producer'
  const isAP   = d['csoc-user-type'] === 'approved-person'
  const isSub  = d['csoc-submission-state'] === 'submitted'
  const metOb  = d['csoc-met-status'] === 'met'
  const metR43 = d['csoc-reg43-met'] === 'yes'

  res.locals.isDirectProducer   = isDP
  res.locals.isComplianceScheme = !isDP
  res.locals.isApprovedPerson   = isAP
  res.locals.isSubmitted        = isSub
  res.locals.submissionState    = d['csoc-submission-state']
  res.locals.metStatus          = d['csoc-met-status']
  res.locals.organisationType   = d['csoc-organisation-type']
  res.locals.userType           = d['csoc-user-type']
  res.locals.reg43Met           = d['csoc-reg43-met']
  res.locals.docLabel           = isDP ? 'certificate' : 'statement'
  res.locals.orgName            = isDP ? 'Petrie and Tew Limited' : 'Hanley Compliance'
  res.locals.complianceCompliant = metOb && metR43
  res.locals.signatoryName       = d['csoc-signatory-name'] || ''
  next()
})

router.post('/csoc/switcher', (req, res) => {
  const keys = ['csoc-organisation-type','csoc-met-status','csoc-user-type','csoc-submission-state','csoc-reg43-met']
  keys.forEach(k => { if (req.body[k]) req.session.data[k] = req.body[k] })
  res.redirect(req.body['redirect-to'] || '/csoc/')
})

router.get('/csoc/clear', (req, res) => {
  const keys = ['csoc-organisation-type','csoc-met-status','csoc-user-type','csoc-submission-state','csoc-reg43-met','csoc-signatory-name']
  keys.forEach(k => delete req.session.data[k])
  res.redirect('/csoc/')
})

router.get('/csoc/',                      (req, res) => res.render('csoc/homepage'))
router.get('/csoc/manage-obligations',    (req, res) => res.render('csoc/manage-obligations'))
router.get('/csoc/understanding-declarations', (req, res) => {
  if (req.session.data['csoc-user-type'] !== 'approved-person') return res.redirect('/csoc/cannot-submit')
  res.render('csoc/understanding-declarations')
})

router.get('/csoc/declaration-of-compliance', (req, res) => {
  if (req.session.data['csoc-user-type'] !== 'approved-person') return res.redirect('/csoc/cannot-submit')
  res.render('csoc/declaration-of-compliance')
})

router.post('/csoc/declaration-of-compliance', (req, res) => {
  if (req.body['csoc-reg43-met']) {
    req.session.data['csoc-reg43-met'] = req.body['csoc-reg43-met']
  }
  const name = (req.body['csoc-signatory-name'] || '').trim()
  const errors = []
  if (!name)                       errors.push({ text: 'You must enter your full name as it appears on this account',          href: '#csoc-signatory-name' })
  else if (name.length < 2)        errors.push({ text: 'Your name must be more than one character',                            href: '#csoc-signatory-name' })
  else if (name.length > 254)      errors.push({ text: 'Your name must be fewer than 255 characters',                          href: '#csoc-signatory-name' })
  else if (/[@#$%&<>]/.test(name)) errors.push({ text: 'Your name cannot contain these characters: @, #, $, %, &, <, >',      href: '#csoc-signatory-name' })

  if (errors.length) {
    res.locals.errors = errors
    res.locals.errorName = errors[0]
    res.locals.signatoryNameValue = req.body['csoc-signatory-name']
    return res.render('csoc/declaration-of-compliance')
  }
  req.session.data['csoc-submission-state'] = 'submitted'
  req.session.data['csoc-signatory-name']   = name
  res.redirect('/csoc/success')
})

router.get('/csoc/cannot-submit', (req, res) => res.render('csoc/cannot-submit'))
router.get('/csoc/success',       (req, res) => res.render('csoc/success'))

router.get('/csoc/view-compliance-document', (req, res) => {
  const d    = req.session.data
  const isDP = d['csoc-organisation-type'] === 'direct-producer'
  const met  = d['csoc-met-status'] === 'met'
  if (isDP) return res.redirect(met ? '/csoc/certificate-of-compliance-met' : '/csoc/certificate-of-compliance-not-met')
  const compliant = met && d['csoc-reg43-met'] === 'yes'
  res.redirect(compliant ? '/csoc/statement-of-compliance-met' : '/csoc/statement-of-compliance-not-met')
})

router.get('/csoc/certificate-of-compliance-met',     (req, res) => res.render('csoc/certificate-of-compliance-met'))
router.get('/csoc/certificate-of-compliance-not-met', (req, res) => res.render('csoc/certificate-of-compliance-not-met'))
router.get('/csoc/statement-of-compliance-met',       (req, res) => res.render('csoc/statement-of-compliance-met'))
router.get('/csoc/statement-of-compliance-not-met',   (req, res) => res.render('csoc/statement-of-compliance-not-met'))

module.exports = router
