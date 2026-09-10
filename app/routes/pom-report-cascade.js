// =====================================================
// POM report creator — CASCADE flow (alternative approach), v6
//
// GOV.UK Prototype Kit rebuild of the exported v0/Next.js prototype in
// app/views/3r/pom/alternative/, adopting its ROUTING idea (build the
// reporting matrix up front through cascading multi-selects, then collect
// data once per leaf combination) — implemented in Node, GOV.UK components
// only, no Next.js.
//
// Expanded towards parity with the item-first v5 journey, adapted to the
// matrix model (entered from packaging-report-method → "Enter directly"):
//   1 materials (full material list incl. flexible/rigid plastic)
//   2 market route (per material)
//   3 packaging type (per route)
//   4 packaging class (per type)
//   5 recycling assessment — recyclability per material, medical materials,
//     and self-managed waste nations (shown only if a self-managed route is used)
//   6 data collection — weight AND number of items per leaf combination
//   7 check and submit
//
// Not carried over (inherently item-first, don't map to the matrix):
//   named packaging items, separate components, per-item packaging function.
// =====================================================

const version = '3r'
const TOTAL_STEPS = 7

module.exports = function registerPomCascade (router, tag) {
  const rbase = '/pom/report-creator/' + tag
  const abs = p => '/' + version + '/pom/report-creator/' + tag + p
  const view = p => '3r/pom/report-creator/' + tag + '/' + p
  const validationOn = req => req.session.data['errorValidation'] === 'on'
  const arr = v => [].concat(v || []).filter(x => x && x !== '_unchecked')

  const MATERIALS = [
    { value: 'aluminium', text: 'Aluminium' },
    { value: 'fibre-composite', text: 'Fibre-based composite' },
    { value: 'glass', text: 'Glass' },
    { value: 'paper-card', text: 'Paper or cardboard' },
    { value: 'plastic-flexible', text: 'Flexible plastic' },
    { value: 'plastic-rigid', text: 'Rigid plastic' },
    { value: 'steel', text: 'Steel' },
    { value: 'wood', text: 'Wood' },
    { value: 'other', text: 'Other' }
  ]
  const ROUTES = [
    { value: 'brand', text: 'Supplied under your brand' },
    { value: 'unbranded', text: 'Packed or filled as unbranded' },
    { value: 'imported', text: 'Imported' },
    { value: 'empty', text: 'Supplied as empty' },
    { value: 'hired', text: 'Hired or loaned' },
    { value: 'online-marketplace', text: 'Supplied through an online marketplace that you own' },
    { value: 'self-consumer', text: 'Self-managed consumer waste' },
    { value: 'self-org', text: 'Self-managed organisation waste' }
  ]
  const TYPES = [
    { value: 'household', text: 'Household packaging' },
    { value: 'non-household', text: 'Non-household packaging' },
    { value: 'household-drinks', text: 'Household drink containers' },
    { value: 'non-household-drinks', text: 'Non-household drink containers' }
  ]
  const CLASSES = [
    { value: 'primary', text: 'Primary packaging' },
    { value: 'secondary', text: 'Secondary packaging' },
    { value: 'shipment', text: 'Shipment packaging' },
    { value: 'tertiary', text: 'Tertiary packaging' }
  ]
  const RECYCLABILITY = [
    { value: 'widely-kerbside', text: 'Widely collected at kerbside' },
    { value: 'take-back', text: 'Collected through a take-back scheme' },
    { value: 'cannot-recycle', text: 'Cannot currently be recycled' },
    { value: 'fully-sorted', text: 'Fully sorted and reprocessed in the UK' },
    { value: 'partially-sorted', text: 'Partially sorted and reprocessed' }
  ]
  const NATIONS = [
    { value: 'england', text: 'England' },
    { value: 'scotland', text: 'Scotland' },
    { value: 'wales', text: 'Wales' },
    { value: 'northern-ireland', text: 'Northern Ireland' }
  ]
  const SELF_ROUTES = ['self-consumer', 'self-org']

  const labelOf = (list, v) => (list.find(o => o.value === v) || {}).text || v
  const routeKey = m => 'v6-route-' + m
  const typeKey = (m, r) => 'v6-type-' + m + '-' + r
  const classKey = (m, r, t) => 'v6-class-' + m + '-' + r + '-' + t
  const weightKey = (m, r, t, c) => 'v6-weight-' + m + '-' + r + '-' + t + '-' + c
  const numberKey = (m, r, t, c) => 'v6-number-' + m + '-' + r + '-' + t + '-' + c
  const recyclabilityKey = m => 'v6-recyclability-' + m

  function routeCombos (data) {
    const out = []
    arr(data['v6-materials']).forEach(m => arr(data[routeKey(m)]).forEach(r => out.push({
      material: m, route: r, materialLabel: labelOf(MATERIALS, m), routeLabel: labelOf(ROUTES, r)
    })))
    return out
  }
  function typeCombos (data) {
    const out = []
    routeCombos(data).forEach(rc => arr(data[typeKey(rc.material, rc.route)]).forEach(t => out.push(Object.assign({}, rc, {
      type: t, typeLabel: labelOf(TYPES, t)
    }))))
    return out
  }
  function matrix (data) {
    const out = []
    typeCombos(data).forEach(tc => arr(data[classKey(tc.material, tc.route, tc.type)]).forEach(c => out.push(Object.assign({}, tc, {
      class: c, classLabel: labelOf(CLASSES, c), name: weightKey(tc.material, tc.route, tc.type, c), numberName: numberKey(tc.material, tc.route, tc.type, c)
    }))))
    return out
  }
  const selfManagedUsed = data => arr(data['v6-materials']).some(m => arr(data[routeKey(m)]).some(r => SELF_ROUTES.indexOf(r) !== -1))

  // Shared "one fieldset per parent combo" checkbox step (steps 3–5)
  function renderCascadeStep (req, res, opts) {
    const fieldsets = opts.parents.map(pc => {
      const sel = arr(req.session.data[opts.name(pc)])
      return {
        legend: opts.legend(pc),
        hint: opts.fieldsetHint ? opts.fieldsetHint(pc) : null,
        name: opts.name(pc),
        error: !!req.session.data['error-' + opts.name(pc)],
        items: opts.options.map(o => ({ value: o.value, text: o.text, checked: sel.includes(o.value) }))
      }
    })
    const errList = fieldsets.filter(f => f.error).map(f => ({ text: opts.errorText, href: '#' + f.name }))
    res.render(view('cascade-step'), {
      basePath: abs(''), stepCurrent: opts.step, totalSteps: TOTAL_STEPS, stepName: opts.stepName, action: opts.action, heading: opts.heading, hint: opts.hint,
      fieldsets: fieldsets, anyError: errList.length > 0, errList: errList
    })
  }
  function saveCascadeStep (req, opts) {
    let hasError = false
    opts.parents.forEach(pc => {
      const key = opts.name(pc)
      const sel = arr(req.body[key])
      req.session.data[key] = sel
      delete req.session.data['error-' + key]
      if (validationOn(req) && sel.length === 0) { req.session.data['error-' + key] = true; hasError = true }
    })
    return hasError
  }

  // ---- entry (straight to materials — report-details step removed) ----
  ;[rbase, rbase + '/', rbase + '/start'].forEach(p => {
    router.get(p, (req, res) => res.redirect(abs('/materials')))
  })

  // ---- Step 1: Materials ----
  router.get(rbase + '/materials', (req, res) => {
    const sel = arr(req.session.data['v6-materials'])
    res.render(view('materials'), {
      basePath: abs(''), stepCurrent: 1, totalSteps: TOTAL_STEPS,
      materialItems: MATERIALS.map(m => ({ value: m.value, text: m.text, checked: sel.includes(m.value) })),
      showError: !!req.session.data['error-v6-materials']
    })
  })
  router.post(rbase + '/materials-answer', (req, res) => {
    const sel = arr(req.body['v6-materials'])
    delete req.session.data['error-v6-materials']
    if (validationOn(req) && sel.length === 0) { req.session.data['error-v6-materials'] = true; return res.redirect(abs('/materials')) }
    req.session.data['v6-materials'] = sel
    return res.redirect(abs('/market-route'))
  })

  // ---- Step 3: Market route (per material) ----
  router.get(rbase + '/market-route', (req, res) => {
    if (!arr(req.session.data['v6-materials']).length) return res.redirect(abs('/materials'))
    renderCascadeStep(req, res, {
      step: 2, stepName: 'Market route', action: 'market-route-answer',
      heading: 'How did you put each material on the market?',
      hint: 'Select at least one market route for each material.',
      errorText: 'Select at least one market route',
      parents: arr(req.session.data['v6-materials']).map(m => ({ material: m, materialLabel: labelOf(MATERIALS, m) })),
      name: pc => routeKey(pc.material), legend: pc => pc.materialLabel, options: ROUTES
    })
  })
  router.post(rbase + '/market-route-answer', (req, res) => {
    const hasError = saveCascadeStep(req, { parents: arr(req.session.data['v6-materials']).map(m => ({ material: m })), name: pc => routeKey(pc.material) })
    return res.redirect(hasError ? abs('/market-route') : abs('/packaging-type'))
  })

  // ---- Step 4: Packaging type (per market route) ----
  router.get(rbase + '/packaging-type', (req, res) => {
    if (!routeCombos(req.session.data).length) return res.redirect(abs('/market-route'))
    renderCascadeStep(req, res, {
      step: 3, stepName: 'Packaging type', action: 'packaging-type-answer',
      heading: 'What is the packaging type?',
      hint: 'Select at least one packaging type for each market route.',
      errorText: 'Select at least one packaging type',
      parents: routeCombos(req.session.data),
      name: pc => typeKey(pc.material, pc.route), legend: pc => pc.materialLabel, fieldsetHint: pc => pc.routeLabel, options: TYPES
    })
  })
  router.post(rbase + '/packaging-type-answer', (req, res) => {
    const hasError = saveCascadeStep(req, { parents: routeCombos(req.session.data), name: pc => typeKey(pc.material, pc.route) })
    return res.redirect(hasError ? abs('/packaging-type') : abs('/packaging-class'))
  })

  // ---- Step 5: Packaging classes (per packaging type) ----
  router.get(rbase + '/packaging-class', (req, res) => {
    if (!typeCombos(req.session.data).length) return res.redirect(abs('/packaging-type'))
    renderCascadeStep(req, res, {
      step: 4, stepName: 'Packaging classes', action: 'packaging-class-answer',
      heading: 'What packaging classes exist?',
      hint: 'Select at least one packaging class for each packaging type.',
      errorText: 'Select at least one packaging class',
      parents: typeCombos(req.session.data),
      name: pc => classKey(pc.material, pc.route, pc.type), legend: pc => pc.materialLabel, fieldsetHint: pc => pc.routeLabel + ' · ' + pc.typeLabel, options: CLASSES
    })
  })
  router.post(rbase + '/packaging-class-answer', (req, res) => {
    const hasError = saveCascadeStep(req, { parents: typeCombos(req.session.data), name: pc => classKey(pc.material, pc.route, pc.type) })
    return res.redirect(hasError ? abs('/packaging-class') : abs('/recycling'))
  })

  // ---- Step 6: Recycling assessment (recyclability per material + medical + self-managed) ----
  router.get(rbase + '/recycling', (req, res) => {
    const materials = arr(req.session.data['v6-materials'])
    if (!materials.length) return res.redirect(abs('/materials'))
    const matFieldsets = materials.map(m => ({
      material: m, name: recyclabilityKey(m), legend: labelOf(MATERIALS, m),
      error: !!req.session.data['error-' + recyclabilityKey(m)],
      items: RECYCLABILITY.map(o => ({ value: o.value, text: o.text, checked: req.session.data[recyclabilityKey(m)] === o.value }))
    }))
    const errList = matFieldsets.filter(f => f.error).map(f => ({ text: 'Select a recyclability rating for ' + labelOf(MATERIALS, f.material), href: '#' + f.name }))
    res.render(view('recycling'), {
      basePath: abs(''), stepCurrent: 5, totalSteps: TOTAL_STEPS,
      matFieldsets: matFieldsets,
      medicalItems: materials.map(m => ({ value: m, text: labelOf(MATERIALS, m), checked: arr(req.session.data['v6-medical']).includes(m) })),
      selfManaged: selfManagedUsed(req.session.data),
      nationCollectedItems: NATIONS.map(n => ({ value: n.value, text: n.text, checked: arr(req.session.data['v6-sm-nation-collected']).includes(n.value) })),
      nationSentItems: NATIONS.map(n => ({ value: n.value, text: n.text, checked: arr(req.session.data['v6-sm-nation-sent']).includes(n.value) })),
      anyError: errList.length > 0, errList: errList
    })
  })
  router.post(rbase + '/recycling-answer', (req, res) => {
    const materials = arr(req.session.data['v6-materials'])
    let hasError = false
    materials.forEach(m => {
      const v = req.body[recyclabilityKey(m)] || ''
      req.session.data[recyclabilityKey(m)] = v
      delete req.session.data['error-' + recyclabilityKey(m)]
      if (validationOn(req) && !v) { req.session.data['error-' + recyclabilityKey(m)] = true; hasError = true }
    })
    req.session.data['v6-medical'] = arr(req.body['v6-medical'])
    req.session.data['v6-sm-nation-collected'] = arr(req.body['v6-sm-nation-collected'])
    req.session.data['v6-sm-nation-sent'] = arr(req.body['v6-sm-nation-sent'])
    return res.redirect(hasError ? abs('/recycling') : abs('/weights'))
  })

  // ---- Step 7: Data collection — weight AND number of items per leaf ----
  router.get(rbase + '/weights', (req, res) => {
    const rows = matrix(req.session.data)
    if (!rows.length) return res.redirect(abs('/packaging-class'))
    rows.forEach(row => { row.value = req.session.data[row.name] || ''; row.number = req.session.data[row.numberName] || '' })
    res.render(view('weights'), { basePath: abs(''), stepCurrent: 6, totalSteps: TOTAL_STEPS, rows: rows, showError: !!req.session.data['error-v6-weights'] })
  })
  router.post(rbase + '/weights-answer', (req, res) => {
    const rows = matrix(req.session.data)
    let missing = false
    rows.forEach(row => {
      const w = (req.body[row.name] || '').trim()
      req.session.data[row.name] = w
      req.session.data[row.numberName] = (req.body[row.numberName] || '').trim()
      if (w === '') missing = true
    })
    delete req.session.data['error-v6-weights']
    if (validationOn(req) && missing) { req.session.data['error-v6-weights'] = true; return res.redirect(abs('/weights')) }
    return res.redirect(abs('/check-answers'))
  })

  // ---- Step 8: Check answers + declaration ----
  router.get(rbase + '/check-answers', (req, res) => {
    const materials = arr(req.session.data['v6-materials'])
    if (!materials.length) return res.redirect(abs('/materials'))
    const data = req.session.data
    const routeRows = materials.map(m => ({
      key: { text: labelOf(MATERIALS, m) },
      value: { text: arr(data[routeKey(m)]).map(r => labelOf(ROUTES, r)).join(', ') || 'None selected' },
      actions: { items: [{ href: abs('/market-route'), text: 'Change', visuallyHiddenText: 'market routes for ' + labelOf(MATERIALS, m) }] }
    }))
    const ramRows = materials.map(m => ({
      key: { text: labelOf(MATERIALS, m) },
      value: { text: labelOf(RECYCLABILITY, data[recyclabilityKey(m)]) || 'Not provided' },
      actions: { items: [{ href: abs('/recycling'), text: 'Change', visuallyHiddenText: 'recyclability for ' + labelOf(MATERIALS, m) }] }
    }))
    if (arr(data['v6-medical']).length) {
      ramRows.push({ key: { text: 'Used in medical packaging' }, value: { text: arr(data['v6-medical']).map(m => labelOf(MATERIALS, m)).join(', ') }, actions: { items: [{ href: abs('/recycling'), text: 'Change', visuallyHiddenText: 'medical packaging materials' }] } })
    }
    if (selfManagedUsed(data)) {
      ramRows.push({ key: { text: 'Self-managed waste collected in' }, value: { text: arr(data['v6-sm-nation-collected']).map(n => labelOf(NATIONS, n)).join(', ') || 'Not provided' }, actions: { items: [{ href: abs('/recycling'), text: 'Change', visuallyHiddenText: 'nations self-managed waste collected in' }] } })
      ramRows.push({ key: { text: 'Self-managed waste sent to' }, value: { text: arr(data['v6-sm-nation-sent']).map(n => labelOf(NATIONS, n)).join(', ') || 'Not provided' }, actions: { items: [{ href: abs('/recycling'), text: 'Change', visuallyHiddenText: 'nations self-managed waste sent to' }] } })
    }
    const rows = matrix(data).map(row => Object.assign({}, row, { value: data[row.name] || '', number: data[row.numberName] || '' }))
    const total = rows.reduce((t, r) => t + (parseFloat(r.value) || 0), 0)
    res.render(view('check-answers'), {
      basePath: abs(''), stepCurrent: 7, totalSteps: TOTAL_STEPS,
      routeRows: routeRows, ramRows: ramRows, rows: rows, total: total,
      showError: !!req.session.data['error-v6-declaration']
    })
  })
  router.post(rbase + '/check-answers-answer', (req, res) => {
    delete req.session.data['error-v6-declaration']
    if (validationOn(req) && arr(req.body['v6-declaration']).length === 0) {
      req.session.data['error-v6-declaration'] = true
      return res.redirect(abs('/check-answers'))
    }
    req.session.data['packaging-data-submitted'] = true
    const now = new Date()
    req.session.data['packaging-data-submitted-date'] = now.getDate() + ' ' + now.toLocaleString('en-GB', { month: 'long' }) + ' ' + now.getFullYear()
    return res.redirect(abs('/confirmation'))
  })

  // ---- Confirmation ----
  router.get(rbase + '/confirmation', (req, res) => {
    res.render(view('confirmation'), { basePath: abs('') })
  })
}
