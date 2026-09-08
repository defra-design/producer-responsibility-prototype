const path = require('path')
const fs = require('fs')
const version = '3r'

// Item-first packaging report creator. Call once per version tag (v4, v5).
module.exports = function registerReportCreator (router, tag) {
  // =====================================================
  // POM report-creator v4 (item-first packaging flow)
  // =====================================================

  var reportCreatorV4Base = version + '/pom/report-creator/' + tag
  var reportCreatorV4View = '3r/pom/report-creator/' + tag

  var v4ViewFolders = {
    'confirm-your-business-information': 'confirm-your-business-information',
    'change-how-you-supply-packaging': 'confirm-your-business-information',

    'list-items': 'packaging-list',
    'items-summary': 'packaging-list',
    'any-separate-components': 'packaging-list',
    'separate-components': 'packaging-list',
    'add-components': 'packaging-list',
    'how-to-classify': 'packaging-list',
    'check-answers': 'packaging-list',

    reusable: 'packaging-type',
    'which-items-reusable': 'packaging-type',
    'drinks-containers': 'packaging-type',
    'drinks-containers-v2': 'packaging-type',
    'which-drinks-containers': 'packaging-type',
    'own-cost-recycling': 'packaging-type',
    'which-own-cost-recycling': 'packaging-type',
    'packaging-disposal': 'packaging-type',
    'which-packaging-disposal': 'packaging-type',
    'packaging-type-yes-no': 'packaging-type',
    'commercial-waste': 'packaging-type',
    'public-bins': 'packaging-type',
    'which-commercial-waste': 'packaging-type',
    'which-public-bins': 'packaging-type',

    materials: 'packaging-material-and-weight',
    'material-type': 'packaging-material-and-weight',
    'packaging-weight': 'packaging-material-and-weight',
    'packaging-number': 'packaging-material-and-weight',
    'drinks-units': 'packaging-material-and-weight',
    'component-material': 'packaging-material-and-weight',
    'component-weight': 'packaging-material-and-weight',
    'component-weight-v2': 'packaging-material-and-weight',

    'packaging-activity': 'how-you-supply-and-use-your-packaging',
    'which-items-activity': 'how-you-supply-and-use-your-packaging',
    'packaging-function': 'how-you-supply-and-use-your-packaging',
    'packaging-function-v2': 'how-you-supply-and-use-your-packaging',
    'primary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'secondary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'shipment-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'tertiary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'reusable-packaging-class': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'which-primary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'which-secondary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'which-shipment-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'which-tertiary-packaging': 'how-you-supply-and-use-your-packaging/packaging-classes',
    'which-reusable-packaging-class': 'how-you-supply-and-use-your-packaging/packaging-classes',

    'self-managed-collection-source': 'recycling-assessment',
    'self-managed-nation-collected': 'recycling-assessment',
    'self-managed-stayed-in-nation': 'recycling-assessment',
    'self-managed-nation-sent': 'recycling-assessment',
    'medical-products': 'recycling-assessment',
    'which-items-medical': 'recycling-assessment',
    'medical-required-red': 'recycling-assessment',
    'which-items-medical-required-red': 'recycling-assessment',
    'cannot-be-recycled': 'recycling-assessment',
    'which-cannot-be-recycled': 'recycling-assessment',
    'widely-collected-kerbside': 'recycling-assessment',
    'which-widely-collected-kerbside': 'recycling-assessment',
    'take-back-scheme-only': 'recycling-assessment',
    'which-take-back-scheme-only': 'recycling-assessment',
    'fully-sorted-reprocessed': 'recycling-assessment',
    'which-fully-sorted-reprocessed': 'recycling-assessment',
    'partially-sorted-reprocessed': 'recycling-assessment',
    'which-partially-sorted-reprocessed': 'recycling-assessment',

    'which-items-brand': 'how-you-supply-and-use-your-packaging',
    'which-items-pack': 'how-you-supply-and-use-your-packaging',
    'which-items-import': 'how-you-supply-and-use-your-packaging',
    'which-items-empty': 'how-you-supply-and-use-your-packaging',
    'which-items-hire': 'how-you-supply-and-use-your-packaging',
    'which-items-marketplace': 'how-you-supply-and-use-your-packaging',
    'packaging-class-start': 'how-you-supply-and-use-your-packaging',
    'which-self-managed-waste': 'packaging-type'
  }

  function v4View (slug) {
    var folder = v4ViewFolders[slug]
    if (folder) return reportCreatorV4View + '/' + folder + '/' + slug
    return reportCreatorV4View + '/' + slug
  }

  function v4FolderForSlug (slug) {
    if (!slug) return null
    if (v4ViewFolders[slug]) return v4ViewFolders[slug]
    var stripped = String(slug)
      .replace(/-answer$/, '')
      .replace(/-add-data$/, '')
      .replace(/-remove-component$/, '')
      .replace(/-remove-item$/, '')
      .replace(/-remove$/, '')
      .replace(/-add$/, '')
    if (stripped !== slug && v4ViewFolders[stripped]) return v4ViewFolders[stripped]
    return null
  }

  function v4UrlPath (slug) {
    var path = String(slug || '').replace(/^\/+/, '')
    var query = ''
    var hash = ''
    var hashIndex = path.indexOf('#')
    if (hashIndex !== -1) {
      hash = path.slice(hashIndex)
      path = path.slice(0, hashIndex)
    }
    var queryIndex = path.indexOf('?')
    if (queryIndex !== -1) {
      query = path.slice(queryIndex)
      path = path.slice(0, queryIndex)
    }
    if (tag === 'v5' && path.indexOf('/') === -1) {
      var folder = v4FolderForSlug(path)
      if (folder) path = folder + '/' + path
    }
    return path + query + hash
  }

  function v4Href (slug) {
    return '/' + reportCreatorV4Base + '/' + v4UrlPath(slug)
  }

  function v4Route (slug) {
    return '/pom/report-creator/' + tag + '/' + v4UrlPath(slug)
  }

  function v4Get (path, viewName) {
    router.get(v4Route(path), function (req, res) {
      res.render(viewName ? v4View(viewName) : v4View(path))
    })
  }

  function v4Post (path, fn) {
    router.post(v4Route(path), fn)
  }

  function v4EnsureItems (req) {
    if (!Array.isArray(req.session.data['v4-items'])) {
      req.session.data['v4-items'] = []
    }
    return req.session.data['v4-items']
  }

  var v4PackagingTestDataProductNames = [
    'Chicken Tikka Masala 400g',
    'Chicken Caesar sandwich',
    'Calderbrook Ginger Beer 330ml',
    'Tomato & Basil pasta sauce'
  ]

  var v4PackagingTestDataFixture = [
    {
      hasComponents: true,
      activity: 'brand',
      components: [
        { name: 'Tray', material: 'plastic-rigid', weight: '84600' },
        { name: 'Card sleeve', material: 'paper', weight: '24900' },
        { name: 'Recipe insert', material: 'paper', weight: '6900' },
        { name: 'Shelf-ready case', material: 'paper', weight: '146300' },
        { name: 'Pallet stretch wrap', material: 'plastic-flexible', weight: '18900' }
      ]
    },
    {
      hasComponents: true,
      activity: 'brand',
      isPublicBins: true,
      components: [
        { name: 'Wrap film', material: 'plastic-flexible', weight: '5550' }
      ]
    },
    {
      hasComponents: true,
      activity: 'brand',
      isDrinksContainer: true,
      components: [
        { name: 'Bottle', material: 'glass', weight: '84000', weightUnits: '420000' },
        { name: 'Can', material: 'aluminium', weight: '24050', weightUnits: '1850000' }
      ]
    },
    {
      hasComponents: false,
      activity: 'pack',
      isCommercialWaste: true,
      material: 'plastic-flexible',
      weight: '14200',
      components: []
    }
  ]

  function v4ParsePackagingTestDataCsv () {
    var csvPath = path.join(__dirname, '..', 'data', 'packaging-test-data-H2.csv')
    var text = fs.readFileSync(csvPath, 'utf8')
    var lines = text.split(/\r?\n/).filter(function (line) { return line.trim() })
    if (lines.length < 2) return []
    var headers = lines[0].split(',').map(function (header) { return header.trim() })
    return lines.slice(1).map(function (line) {
      var cells = line.split(',').map(function (cell) { return cell.trim() })
      var row = {}
      headers.forEach(function (header, index) {
        row[header] = cells[index] || ''
      })
      return row
    })
  }

  function v4ProductIndexFromTestDataRow (row) {
    if (row.packaging_activity === 'PF') return 3
    if (row.packaging_type === 'PB') return 1
    if (row.packaging_type === 'HDC') return 2
    return 0
  }

  function v4ItemsFromPackagingTestData () {
    var rows = v4ParsePackagingTestDataCsv()
    var grouped = v4PackagingTestDataProductNames.map(function () { return [] })
    rows.forEach(function (row) {
      var index = v4ProductIndexFromTestDataRow(row)
      if (grouped[index]) grouped[index].push(row)
    })
    return v4PackagingTestDataProductNames.map(function (name, index) {
      var fixture = v4PackagingTestDataFixture[index] || {}
      var components = (fixture.components || []).map(function (component) {
        return Object.assign({}, component)
      })
      var item = {
        name: name,
        done: false,
        hasComponents: !!fixture.hasComponents,
        components: components,
        isDrinksContainer: !!fixture.isDrinksContainer,
        testDataRows: grouped[index]
      }
      if (fixture.activity) item.activity = fixture.activity
      if (fixture.isPublicBins) item.isPublicBins = true
      if (fixture.isCommercialWaste) item.isCommercialWaste = true
      if (fixture.material) item.material = fixture.material
      if (fixture.weight) item.weight = fixture.weight
      if (fixture.isDrinksContainer && components.length === 1) {
        item.drinksUnits = components[0].weightUnits || ''
      }
      return item
    })
  }

  var v4DefaultRegisteredActivities = ['brand', 'marketplace', 'import', 'pack']

  var v4AllActivities = [
    {
      value: 'brand',
      text: 'Supply under your brand',
      hint: 'You supply packaged goods under your own brand, or you are a UK brand owner responsible for an import'
    },
    {
      value: 'marketplace',
      text: 'Supply through an online marketplace',
      hint: 'You operate a website allowing non-UK businesses to sell goods into the UK'
    },
    {
      value: 'import',
      text: 'Import',
      hint: 'You import packaging (filled or unfilled) and supply or discard it in the UK, and you are not the brand owner'
    },
    {
      value: 'empty',
      text: 'Supply as empty',
      hint: 'You manufacture or import empty packaging and supply it to a business that is not a large producer'
    },
    {
      value: 'hire',
      text: 'Hire or loan',
      hint: 'You hire or loan out reusable packaging (report on first supply only)'
    },
    {
      value: 'pack',
      text: 'Pack or fill',
      hint: 'You place goods into unbranded packaging (or branded packaging where the brand owner is not a large producer)'
    }
  ]

  var v4ActivitySteps = [
    {
      value: 'brand',
      sessionKey: 'v4-previous-brand',
      slug: 'which-items-brand',
      heading: 'Which of your packaged goods do you supply under your own brand?',
      fieldName: 'brand-items'
    },
    {
      value: 'pack',
      sessionKey: 'v4-previous-pack',
      slug: 'which-items-pack',
      heading: 'Which of your packaging do you fill or package for someone else?',
      fieldName: 'pack-items'
    },
    {
      value: 'import',
      sessionKey: 'v4-previous-import',
      slug: 'which-items-import',
      heading: 'Which of your packaging do you import into the UK that is discarded but you are not the brand owner of?',
      fieldName: 'import-items'
    },
    {
      value: 'empty',
      sessionKey: 'v4-previous-empty',
      slug: 'which-items-empty',
      heading: 'Which of your packaging is manufactured or imported as empty and supplied to a business that is not a large producer?',
      fieldName: 'empty-items'
    },
    {
      value: 'hire',
      sessionKey: 'v4-previous-hire',
      slug: 'which-items-hire',
      heading: 'Which of your packaging is reusable and is hired or loaned out?',
      fieldName: 'hire-items'
    },
    {
      value: 'marketplace',
      sessionKey: 'v4-previous-marketplace',
      slug: 'which-items-marketplace',
      heading: 'Which of your packaged goods are supplied through an online marketplace?',
      fieldName: 'marketplace-items'
    }
  ]

  function v4EnsureActivityDefaults (req) {
    var previousDefaults = {
      'v4-previous-brand': 'yes',
      'v4-previous-pack': 'no',
      'v4-previous-import': 'yes',
      'v4-previous-empty': 'no',
      'v4-previous-hire': 'no',
      'v4-previous-marketplace': 'no'
    }
    Object.keys(previousDefaults).forEach(function (key) {
      if (req.session.data[key] === undefined) {
        req.session.data[key] = previousDefaults[key]
      }
    })
  }

  function v4GetConfirmedActivitySteps (req) {
    v4EnsureActivityDefaults(req)
    return v4ActivitySteps.filter(function (step) {
      return req.session.data[step.sessionKey] === 'yes'
    })
  }

  function v4SupplyDone (req) {
    var items = v4EnsureItems(req)
    if (!items.length) return false
    if (!v4GetConfirmedActivitySteps(req).length) return true
    return items.every(function (item) { return !!item.activity })
  }

  function v4UseDone (req) {
    v4FinalizeDerivedClasses(req)
    var items = v4EnsureItems(req)
    if (!items.length) return false
    return items.every(function (item) {
      return v4ItemPackagingClassResolved(item)
    })
  }

  function v4ItemIsSelfManaged (item) {
    return !!item.isOwnCostRecycling
  }

  function v4HasSelfManagedItems (req) {
    return v4EnsureItems(req).some(function (item) {
      return v4ItemIsSelfManaged(item)
    })
  }

  function v4SelfManagedDone (req) {
    if (!v4HasSelfManagedItems(req)) return true
    if (req.session.data['v4-self-managed-done'] === true) return true
    var source = req.session.data['self-managed-collection-source']
    if (source !== 'from-consumers' && source !== 'on-site') return false
    if (!req.session.data['self-managed-nation-collected']) return false
    var stayed = req.session.data['self-managed-stayed-in-nation']
    if (stayed !== 'yes' && stayed !== 'no') return false
    if (stayed === 'no' && !req.session.data['self-managed-nation-sent']) return false
    return true
  }

  function v4NationCode (value) {
    var map = {
      england: 'EN',
      wales: 'WS',
      scotland: 'SC',
      'northern-ireland': 'NI'
    }
    return map[value] || ''
  }

  function v4NationLabel (value) {
    var map = {
      england: 'England',
      wales: 'Wales',
      scotland: 'Scotland',
      'northern-ireland': 'Northern Ireland',
      EN: 'England',
      WS: 'Wales',
      SC: 'Scotland',
      NI: 'Northern Ireland'
    }
    return map[value] || value || null
  }

  function v4ApplySelfManagedAnswersToItems (req) {
    var source = req.session.data['self-managed-collection-source']
    var fromCode = v4NationCode(req.session.data['self-managed-nation-collected'])
    var stayed = req.session.data['self-managed-stayed-in-nation'] === 'yes'
    var toCode = stayed ? fromCode : v4NationCode(req.session.data['self-managed-nation-sent'])
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      if (!v4ItemIsSelfManaged(item)) return
      item.selfManagedCollectionSource = source
      item.fromCountry = fromCode
      item.toCountry = toCode
      item.packagingType = source === 'on-site' ? 'OW' : 'CW'
      var options = v4ClassOptions(item)
      if (options.length === 1) {
        v4AssignPackagingClass(item, options[0])
      } else if (options.length === 0) {
        item.packagingClass = 'BLANK'
        delete item.packagingFunction
      }
    })
    req.session.data['v4-items'] = items
  }

  function v4RamEligibleItems (req) {
    var settings = v4EnsureSettings(req)
    return v4EnsureItems(req)
      .map(function (item, index) { return { item: item, index: index } })
      .filter(function (entry) {
        return !v4ItemIsSelfManaged(entry.item) &&
          v4ItemRecyclabilityRequired(entry.item, settings.producerSize)
      })
  }

  function v4MedicalRequiredRedSelectable (req) {
    var items = v4EnsureItems(req)
    var medical = items
      .map(function (item, index) { return { item: item, index: index } })
      .filter(function (entry) {
        return !v4ItemIsSelfManaged(entry.item) && entry.item.isMedical
      })
    if (medical.length) return medical
    return items
      .map(function (item, index) { return { item: item, index: index } })
      .filter(function (entry) { return !v4ItemIsSelfManaged(entry.item) })
  }

  function v4ApplyMedicalRequiredRedToSingleItem (req, entry) {
    var items = v4EnsureItems(req)
    items.forEach(function (item, i) {
      if (v4ItemIsSelfManaged(item)) {
        item.medicalRequiredRed = false
        return
      }
      item.medicalRequiredRed = i === entry.index
    })
    req.session.data['v4-items'] = items
    req.session.data['recyclability-result'] = 'amber-medical'
  }

  var v4RamAssessmentSteps = [
    {
      sessionKey: 'cannot-be-recycled',
      slug: 'cannot-be-recycled',
      whichSlug: 'which-cannot-be-recycled',
      itemFlag: 'cannotBeRecycled',
      fieldName: 'cannot-be-recycled-items',
      heading: 'Do you supply any packaging that cannot be recycled?',
      whichHeading: 'Which of your packaging cannot be recycled?',
      allSkipsRemaining: true
    },
    {
      sessionKey: 'widely-collected-kerbside',
      slug: 'widely-collected-kerbside',
      whichSlug: 'which-widely-collected-kerbside',
      itemFlag: 'widelyCollectedKerbside',
      fieldName: 'widely-collected-kerbside-items',
      heading: 'Is any of your packaging widely collected for recycling at the kerbside?',
      whichHeading: 'Which of your packaging is widely collected for recycling at the kerbside?'
    },
    {
      sessionKey: 'take-back-scheme-only',
      slug: 'take-back-scheme-only',
      whichSlug: 'which-take-back-scheme-only',
      itemFlag: 'takeBackSchemeOnly',
      fieldName: 'take-back-scheme-only-items',
      heading: 'Is any of your packaging only collected for recycling through a dedicated take-back scheme?',
      whichHeading: 'Which of your packaging is only collected for recycling through a dedicated take-back scheme?'
    },
    {
      sessionKey: 'fully-sorted-reprocessed',
      slug: 'fully-sorted-reprocessed',
      whichSlug: 'which-fully-sorted-reprocessed',
      itemFlag: 'fullySortedReprocessed',
      fieldName: 'fully-sorted-reprocessed-items',
      heading: 'Can any of your packaging be fully sorted and reprocessed without contaminants?',
      whichHeading: 'Which of your packaging can be fully sorted and reprocessed?',
      listComponents: true
    },
    {
      sessionKey: 'partially-sorted-reprocessed',
      slug: 'partially-sorted-reprocessed',
      whichSlug: 'which-partially-sorted-reprocessed',
      itemFlag: 'partiallySortedReprocessed',
      fieldName: 'partially-sorted-reprocessed-items',
      heading: 'Can any of your packaging be partially sorted and reprocessed with only minor contaminants?',
      whichHeading: 'Which of your packaging can be partially sorted and reprocessed?',
      listComponents: true
    }
  ]

  function v4RamStepBySlug (slug) {
    return v4RamAssessmentSteps.find(function (step) {
      return step.slug === slug || step.whichSlug === slug
    }) || null
  }

  function v4RamPriorFlags (step) {
    var stepIndex = v4RamAssessmentSteps.indexOf(step)
    var flags = ['medicalRequiredRed']
    for (var i = 0; i < stepIndex; i++) {
      flags.push(v4RamAssessmentSteps[i].itemFlag)
    }
    return flags
  }

  function v4RamIsClaimed (target, flags) {
    if (!target || !flags || !flags.length) return false
    return flags.some(function (flag) {
      return !!target[flag]
    })
  }

  function v4RamItemLevelPriorFlags (priorFlags) {
    return priorFlags.filter(function (flag) {
      return flag === 'medicalRequiredRed' ||
        flag === 'cannotBeRecycled' ||
        flag === 'widelyCollectedKerbside' ||
        flag === 'takeBackSchemeOnly'
    })
  }

  function v4RamSelectableForStep (req, step) {
    var priorFlags = v4RamPriorFlags(step)
    var itemLevelFlags = v4RamItemLevelPriorFlags(priorFlags)
    return v4RamEligibleItems(req).filter(function (entry) {
      if (v4RamIsClaimed(entry.item, itemLevelFlags)) return false
      if (!step.listComponents) {
        return !v4RamIsClaimed(entry.item, priorFlags)
      }
      if (entry.item.hasComponents && entry.item.components && entry.item.components.length) {
        return entry.item.components.some(function (component) {
          return !v4RamIsClaimed(component, priorFlags)
        })
      }
      return !v4RamIsClaimed(entry.item, priorFlags)
    })
  }

  function v4RamHasPriorExclusions (req, step) {
    var priorFlags = v4RamPriorFlags(step)
    if (!priorFlags.length) return false
    return v4RamEligibleItems(req).some(function (entry) {
      if (v4RamIsClaimed(entry.item, priorFlags)) return true
      if (entry.item.components && entry.item.components.length) {
        return entry.item.components.some(function (component) {
          return v4RamIsClaimed(component, priorFlags)
        })
      }
      return false
    })
  }

  function v4RamShowAllOption (req, step) {
    if (step.itemFlag === 'cannotBeRecycled') return true
    return !v4RamHasPriorExclusions(req, step)
  }

  function v4RamPackagingUnitsForStep (req, step) {
    var priorFlags = v4RamPriorFlags(step)
    var itemLevelFlags = v4RamItemLevelPriorFlags(priorFlags)
    var units = []
    v4RamEligibleItems(req).forEach(function (entry) {
      var item = entry.item
      var itemIndex = entry.index

      if (v4RamIsClaimed(item, itemLevelFlags)) return

      if (step.listComponents && item.hasComponents && item.components && item.components.length) {
        item.components.forEach(function (component, cIndex) {
          if (v4RamIsClaimed(component, priorFlags)) return
          units.push({
            value: 'c-' + itemIndex + '-' + cIndex,
            label: item.name + ': ' + (component.name || ('Component ' + (cIndex + 1))),
            kind: 'component',
            itemIndex: itemIndex,
            componentIndex: cIndex,
            checked: !!component[step.itemFlag]
          })
        })
        return
      }

      if (v4RamIsClaimed(item, priorFlags)) return
      units.push({
        value: step.listComponents ? ('i-' + itemIndex) : String(itemIndex),
        label: item.name,
        kind: 'item',
        itemIndex: itemIndex,
        checked: !!item[step.itemFlag]
      })
    })
    return units
  }

  function v4ClearRamStepFlags (items, step) {
    items.forEach(function (item) {
      item[step.itemFlag] = false
      if (step.listComponents && item.components && item.components.length) {
        item.components.forEach(function (component) {
          component[step.itemFlag] = false
        })
      }
    })
  }

  function v4ApplyRamUnitSelection (items, step, units, raw) {
    var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
    var all = list.indexOf('all') !== -1
    var selectedValues = list.map(String)
    var unitItemIndexes = {}
    units.forEach(function (unit) {
      unitItemIndexes[unit.itemIndex] = true
    })

    items.forEach(function (item, i) {
      if (!unitItemIndexes[i]) return
      item[step.itemFlag] = false
      if (step.listComponents && item.components && item.components.length) {
        item.components.forEach(function (component) {
          component[step.itemFlag] = false
        })
      }
    })

    if (list.indexOf('none') !== -1) return

    units.forEach(function (unit) {
      var selected = all || selectedValues.indexOf(String(unit.value)) !== -1
      if (!selected) return
      if (unit.kind === 'component') {
        var parent = items[unit.itemIndex]
        if (parent && parent.components && parent.components[unit.componentIndex]) {
          parent.components[unit.componentIndex][step.itemFlag] = true
        }
      } else {
        items[unit.itemIndex][step.itemFlag] = true
      }
    })
  }

  function v4ApplyRamSingleUnit (items, step, unit) {
    v4ClearRamStepFlags(items, step)
    if (unit.kind === 'component') {
      var parent = items[unit.itemIndex]
      if (parent && parent.components && parent.components[unit.componentIndex]) {
        parent.components[unit.componentIndex][step.itemFlag] = true
      }
    } else if (items[unit.itemIndex]) {
      items[unit.itemIndex][step.itemFlag] = true
    }
  }

  function v4RamNextHref (step) {
    var idx = v4RamAssessmentSteps.indexOf(step)
    if (idx === -1 || idx >= v4RamAssessmentSteps.length - 1) return null
    var next = v4RamAssessmentSteps[idx + 1]
    var slug = v5SkipToWhich() ? next.whichSlug : next.slug
    return v4Href(slug)
  }

  function v4ContinueRamAssessment (req, res) {
    req.session.data['v4-recyclability-done'] = true
    return res.redirect(v4Href('task-list'))
  }

  function v4StartRemainingRam (req, res) {
    delete req.session.data['v4-recyclability-done']
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-cannot-be-recycled'))
    }
    return res.redirect(v4Href('cannot-be-recycled'))
  }

  function v4ContinueAfterRamYesNo (req, res, step) {
    var answer = req.session.data[step.sessionKey]
    if (answer !== 'yes') {
      var items = v4EnsureItems(req)
      v4ClearRamStepFlags(items, step)
      req.session.data['v4-items'] = items
      var nextHref = v4RamNextHref(step)
      if (nextHref) return res.redirect(nextHref)
      return v4ContinueRamAssessment(req, res)
    }

    var units = v4RamPackagingUnitsForStep(req, step)
    if (!units.length) {
      var nextEmpty = v4RamNextHref(step)
      if (nextEmpty) return res.redirect(nextEmpty)
      return v4ContinueRamAssessment(req, res)
    }

    if (units.length === 1) {
      var itemsSingle = v4EnsureItems(req)
      v4ApplyRamSingleUnit(itemsSingle, step, units[0])
      req.session.data['v4-items'] = itemsSingle
      if (step.allSkipsRemaining) {
        return v4ContinueRamAssessment(req, res)
      }
      var nextAfterSingle = v4RamNextHref(step)
      if (nextAfterSingle) return res.redirect(nextAfterSingle)
      return v4ContinueRamAssessment(req, res)
    }

    return res.redirect(v4Href(step.whichSlug))
  }

  function v4ContinueAfterRamWhich (req, res, step, raw) {
    var items = v4EnsureItems(req)
    var units = v4RamPackagingUnitsForStep(req, step)
    v4ApplyRamUnitSelection(items, step, units, raw)
    req.session.data['v4-items'] = items

    var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
    var all = list.indexOf('all') !== -1
    var none = list.indexOf('none') !== -1
    var anySelected = units.some(function (unit) {
      if (unit.kind === 'component') {
        var parent = items[unit.itemIndex]
        return !!(parent && parent.components && parent.components[unit.componentIndex] && parent.components[unit.componentIndex][step.itemFlag])
      }
      return !!items[unit.itemIndex][step.itemFlag]
    })
    req.session.data[step.sessionKey] = (!none && (all || anySelected)) ? 'yes' : 'no'
    var allOfPool = units.length > 0 && (
      all || units.every(function (unit) {
        if (unit.kind === 'component') {
          var parent = items[unit.itemIndex]
          return !!(parent && parent.components && parent.components[unit.componentIndex] && parent.components[unit.componentIndex][step.itemFlag])
        }
        return !!items[unit.itemIndex][step.itemFlag]
      })
    )
    if (step.allSkipsRemaining && allOfPool) {
      return v4ContinueRamAssessment(req, res)
    }

    var nextHref = v4RamNextHref(step)
    if (nextHref) return res.redirect(nextHref)
    return v4ContinueRamAssessment(req, res)
  }

  function v4ItemPrimaryMaterial (item) {
    if (item.hasComponents && item.components && item.components.length) {
      return item.components[0].material
    }
    return item.material
  }

  function v4ItemRecyclabilityRequired (item, producerSize) {
    if (v4ItemIsSelfManaged(item)) return false
    var type = item.packagingType || v4DerivePackagingType(item, producerSize)
    if (type === 'HH' || type === 'PB') return true
    if (type === 'HDC') {
      if (producerSize !== 'large') return false
      return v4ItemPrimaryMaterial(item) === 'glass'
    }
    return false
  }

  var v4RamRatingLabels = {
    green: 'Green - Recyclable (G)',
    amber: 'Amber - Partially recyclable (A)',
    red: 'Red - Not recyclable (R)',
    'amber-medical': 'Amber - Medical (A-M)',
    'green-medical': 'Green - Medical (G-M)',
    'red-medical': 'Red - Medical (R-M)'
  }

  function v4MedicaliseRamRating (rating, isMedical) {
    if (!rating || !isMedical) return rating
    if (rating === 'green') return 'green-medical'
    if (rating === 'amber') return 'amber-medical'
    if (rating === 'red') return 'red-medical'
    return rating
  }

  function v4DeriveRamRatingForUnit (unit, item) {
    if (!unit) return null
    if (item && item.medicalRequiredRed) return 'amber-medical'
    var isMedical = !!(item && item.isMedical)
    if (unit.cannotBeRecycled) return v4MedicaliseRamRating('red', isMedical)
    if (unit.partiallySortedReprocessed) return v4MedicaliseRamRating('amber', isMedical)
    if (unit.fullySortedReprocessed) return v4MedicaliseRamRating('green', isMedical)
    if (unit.takeBackSchemeOnly) return v4MedicaliseRamRating('amber', isMedical)
    if (unit.widelyCollectedKerbside) return v4MedicaliseRamRating('green', isMedical)
    return null
  }

  function v4ItemRamDisplay (item, producerSize, assessmentDone) {
    if (!v4ItemRecyclabilityRequired(item, producerSize)) {
      return { applicable: false, value: 'Not applicable' }
    }
    if (item.hasComponents && item.components && item.components.length) {
      var parts = []
      item.components.forEach(function (component) {
        var rating = v4DeriveRamRatingForUnit(component, item)
        if (!rating) rating = v4DeriveRamRatingForUnit(item, item)
        if (rating) {
          parts.push((component.name || 'Component') + ': ' + (v4RamRatingLabels[rating] || rating))
        }
      })
      if (parts.length) return { applicable: true, value: parts.join('; ') }
    }
    var itemRating = v4DeriveRamRatingForUnit(item, item)
    if (itemRating) {
      return { applicable: true, value: v4RamRatingLabels[itemRating] || itemRating }
    }
    if (assessmentDone) {
      return { applicable: true, value: v4RamRatingLabels.red }
    }
    return { applicable: true, value: 'Not determined' }
  }

  function v4ItemSelfManagedDisplay (item, data) {
    if (!v4ItemIsSelfManaged(item)) {
      return { applicable: false, value: 'Not applicable' }
    }
    var source = item.selfManagedCollectionSource || data['self-managed-collection-source']
    if (source === 'from-consumers') return { applicable: true, value: 'From consumers (CW)' }
    if (source === 'on-site') return { applicable: true, value: 'On site (OW)' }
    return { applicable: true, value: 'Yes' }
  }

  function v4RecyclabilityRequired (req) {
    v4ApplyPackagingTypes(req)
    var settings = v4EnsureSettings(req)
    var items = v4EnsureItems(req)
    if (!items.length) return false
    return items.some(function (item) {
      return v4ItemRecyclabilityRequired(item, settings.producerSize)
    })
  }

  function v4AssessmentRequired (req) {
    if (v4IsSmallProducer(req)) return false
    return v4HasSelfManagedItems(req) || v4RecyclabilityRequired(req)
  }

  function v4RecyclabilityDone (req) {
    if (!v4AssessmentRequired(req)) return true
    if (!v4SelfManagedDone(req)) return false
    if (!v4RecyclabilityRequired(req)) return true
    return req.session.data['v4-recyclability-done'] === true
  }

  function v4RecyclabilityHref (req) {
    if (!v4SupplyUseDone(req)) return null
    if (!v4AssessmentRequired(req)) return null
    if (v4HasSelfManagedItems(req) && !v4SelfManagedDone(req)) {
      return v4Href('self-managed-collection-source')
    }
    if (v4RecyclabilityRequired(req)) {
      if (v5SkipToWhich()) return v4Href('which-items-medical')
      return v4Href('medical-products')
    }
    return null
  }

  function v4ContinueAfterSelfManaged (req, res) {
    v4ApplySelfManagedAnswersToItems(req)
    req.session.data['v4-self-managed-done'] = true
    if (v4RecyclabilityRequired(req)) {
      if (v5SkipToWhich()) {
        return res.redirect(v4Href('which-items-medical'))
      }
      return res.redirect(v4Href('medical-products'))
    }
    req.session.data['v4-recyclability-done'] = true
    return res.redirect(v4Href('task-list'))
  }

  function v4SupplyActivitiesHref (req) {
    if (!v4SupplyDone(req)) {
      var steps = v4GetConfirmedActivitySteps(req)
      if (steps.length) return v4Href(steps[0].slug)
    }
    return null
  }

  function v4SupplyHref (req) {
    var href = v4SupplyActivitiesHref(req)
    if (href) return href
    var steps = v4GetConfirmedActivitySteps(req)
    if (steps.length) return v4Href(steps[0].slug)
    return null
  }

  function v4UseActivitiesHref (req) {
    if (v4SupplyDone(req) && !v4UseDone(req)) {
      return v4Href('packaging-class-start')
    }
    return null
  }

  function v4UseHref (req) {
    var href = v4UseActivitiesHref(req)
    if (href) return href
    if (v4UseDone(req)) {
      return v4Href('packaging-class-start')
    }
    return null
  }

  function v4SupplyUseDone (req) {
    return v4SupplyDone(req) && v4UseDone(req)
  }

  function v4SupplyUseHref (req) {
    var href = v4SupplyActivitiesHref(req) || v4UseActivitiesHref(req)
    if (href) return href
    var steps = v4GetConfirmedActivitySteps(req)
    if (steps.length) return v4Href(steps[0].slug)
    return v4Href('packaging-class-start')
  }

  function v4ContinueAfterSupplyUse (req, res) {
    return res.redirect(v4Href('task-list'))
  }

  function v4SupplyUseActivitiesHref (req) {
    return v4SupplyUseHref(req) || v4RecyclabilityHref(req) || v4Href('task-list')
  }

  function v4SkipUnconfirmedActivity (req, res, step) {
    v4EnsureActivityDefaults(req)
    if (req.session.data[step.sessionKey] === 'yes') return false
    var fullIdx = v4ActivitySteps.indexOf(step)
    for (var i = fullIdx + 1; i < v4ActivitySteps.length; i++) {
      if (req.session.data[v4ActivitySteps[i].sessionKey] === 'yes') {
        res.redirect(v4Href(v4ActivitySteps[i].slug))
        return true
      }
    }
    req.session.data['v4-activity-index'] = 0
    res.redirect(v4Href('task-list'))
    return true
  }

  function v4RedirectAfterActivityStep (req, res, step) {
    var confirmed = v4GetConfirmedActivitySteps(req)
    var stepIndex = confirmed.findIndex(function (s) { return s.slug === step.slug })
    var next = confirmed[stepIndex + 1]
    if (next) {
      return res.redirect(v4Href(next.slug))
    }
    return v4StartPackagingClassJourney(req, res)
  }

  var v4ClassByType = {
    OM: ['P6'],
    HH: ['P1', 'P3'],
    NH: ['P1', 'P2', 'P3', 'P4'],
    SP: ['P1', 'P2', 'P3', 'P4'],
    RU: ['P1', 'P5'],
    CW: ['O1'],
    CLR: ['O1'],
    OW: ['O2'],
    PB: ['B1'],
    HDC: [],
    NDC: []
  }

  function v4ClassOptions (item) {
    var base = v4ClassByType[item.packagingType]
    if (base === undefined) return []
    return base.slice()
  }

  function v4ItemPackagingClassResolved (item) {
    return item.packagingClass !== undefined && item.packagingClass !== null
  }

  var v4PackagingClassLabels = {
    P1: 'Primary (P1)',
    P2: 'Secondary (P2)',
    P3: 'Shipment (P3)',
    P4: 'Tertiary (P4)',
    P5: 'Reusable (P5)',
    P6: 'Online marketplace (P6)',
    O1: 'Self-managed consumer waste (O1)',
    O2: 'Self-managed organisation waste (O2)',
    B1: 'Public bins (B1)',
    BLANK: 'Not applicable'
  }

  var v4PackagingTypeLabels = {
    OM: 'Online marketplace (OM)',
    HH: 'Household (HH)',
    NH: 'Non-household (NH)',
    SP: 'Small organisation (SP)',
    RU: 'Reusable (RU)',
    CW: 'Consumer waste (CW)',
    CLR: 'Closed loop (CLR)',
    OW: 'Organisation waste (OW)',
    PB: 'Public bins (PB)',
    HDC: 'Household drinks container (HDC)',
    NDC: 'Non-household drinks container (NDC)'
  }

  var v4MaterialLabels = {
    aluminium: 'Aluminium (AL)',
    fibre: 'Fibre-based composite (FC)',
    glass: 'Glass (GL)',
    paper: 'Paper or cardboard (PC)',
    'plastic-flexible': 'Plastic - flexible (PL)',
    'plastic-rigid': 'Plastic - rigid (PL)',
    steel: 'Steel (ST)',
    wood: 'Wood (WD)',
    other: 'Other (OT)'
  }

  var v4ActivityValueLabels = {
    brand: 'Brand owner (BO)',
    pack: 'Pack or fill (PF)',
    import: 'Import (IM)',
    empty: 'Supply as empty (SE)',
    hire: 'Hire or loan (HL)',
    marketplace: 'Online marketplace (OM)'
  }

  function v4YesNoLabel (value) {
    if (value === 'yes') return 'Yes'
    if (value === 'no') return 'No'
    return null
  }

  function v4IdentifiedValueIsBlank (value) {
    return value === undefined || value === null || value === '' || value === 'BLANK'
  }

  function v4PushIdentifiedRow (rows, label, value, options) {
    options = options || {}
    var blank = v4IdentifiedValueIsBlank(value)
    // Determined fields that are blank must still appear explicitly as "Blank"
    if (blank && !options.determined) return
    if (blank) {
      rows.push({ label: label, value: 'Blank', blank: true })
      return
    }
    rows.push({ label: label, value: String(value), blank: false })
  }

  function v4MaterialSubtypeLabel (material) {
    if (material === 'plastic-rigid') return 'Rigid'
    if (material === 'plastic-flexible') return 'Flexible'
    return null
  }

  function v4BuildIdentifiedValues (req) {
    var data = req.session.data || {}
    var settings = v4EnsureSettings(req)
    var items = v4EnsureItems(req)
    var sections = []

    var orgRows = []
    v4PushIdentifiedRow(orgRows, 'Producer size', settings.producerSize === 'small' ? 'Small' : 'Large')
    v4PushIdentifiedRow(orgRows, 'Reporting period', data['v4-reporting-period'])
    if (data['v4-reporting-subsidiaries'] === 'yes') {
      v4PushIdentifiedRow(orgRows, 'Subsidiaries', 'Yes (' + (data['v4-subsidiary-count'] || '0') + ')')
    } else if (data['v4-reporting-subsidiaries'] === 'no') {
      v4PushIdentifiedRow(orgRows, 'Subsidiaries', 'No')
    }
    v4PushIdentifiedRow(orgRows, 'Packaging list changed', v4YesNoLabel(data['v4-products-same-as-last']))
    if (orgRows.length) {
      sections.push({ title: 'Organisation', rows: orgRows })
    }

    var activityRows = []
    v4ActivitySteps.forEach(function (step) {
      var answer = v4YesNoLabel(data[step.sessionKey])
      if (answer) {
        v4PushIdentifiedRow(activityRows, v4ActivityValueLabels[step.value] || step.value, answer)
      }
    })
    if (activityRows.length) {
      sections.push({ title: 'How you supply packaging', rows: activityRows })
    }

    var typeRows = []
    if (settings.producerSize === 'small') {
      v4PushIdentifiedRow(typeRows, 'Drinks containers', v4YesNoLabel(data['drinks-containers-any']))
    } else {
      v4PushIdentifiedRow(typeRows, 'Reusable packaging', v4YesNoLabel(data['reusable']))
      v4PushIdentifiedRow(typeRows, 'Drinks containers', v4YesNoLabel(data['drinks-containers-any']))
      v4PushIdentifiedRow(typeRows, 'Own-cost recycling', v4YesNoLabel(data['own-cost-recycling']))
      v4PushIdentifiedRow(typeRows, 'Commercial waste', v4YesNoLabel(data['commercial-waste']))
      v4PushIdentifiedRow(typeRows, 'Public bins', v4YesNoLabel(data['public-bins']))
    }
    if (typeRows.length) {
      sections.push({ title: 'Packaging type answers', rows: typeRows })
    }

    items.forEach(function (item, index) {
      var itemRows = []
      v4PushIdentifiedRow(itemRows, 'Name', item.name)
      if (item.hasComponents === true) {
        v4PushIdentifiedRow(itemRows, 'Separate components', 'Yes')
      } else if (item.hasComponents === false) {
        v4PushIdentifiedRow(itemRows, 'Separate components', 'No')
      }
      if (item.components && item.components.length) {
        item.components.forEach(function (component, cIndex) {
          var label = 'Component ' + (cIndex + 1) + (component.name ? ' (' + component.name + ')' : '')
          var parts = []
          if (component.material) {
            parts.push(v4MaterialLabels[component.material] || component.material)
          }
          if (component.weight) {
            parts.push(component.weight + (component.weightUnit || 'kg'))
          }
          if (parts.length) v4PushIdentifiedRow(itemRows, label, parts.join(' · '))
          if (component.material) {
            v4PushIdentifiedRow(
              itemRows,
              'Component ' + (cIndex + 1) + ' subtype',
              v4MaterialSubtypeLabel(component.material),
              { determined: true }
            )
          }
        })
      } else {
        if (item.material) {
          v4PushIdentifiedRow(itemRows, 'Material', v4MaterialLabels[item.material] || item.material)
          v4PushIdentifiedRow(itemRows, 'Material subtype', v4MaterialSubtypeLabel(item.material), { determined: true })
        }
        if (item.weight) {
          v4PushIdentifiedRow(itemRows, 'Weight', item.weight + (item.weightUnit || 'kg'))
        }
        if (item.isDrinksContainer) {
          v4PushIdentifiedRow(itemRows, 'Units', item.drinksUnits || item.weightUnits, { determined: true })
        } else if (item.weightUnits) {
          v4PushIdentifiedRow(itemRows, 'Units', item.weightUnits)
        } else if (item.material || item.weight) {
          v4PushIdentifiedRow(itemRows, 'Units', null, { determined: true })
        }
      }
      if (item.isDrinksContainer) {
        v4PushIdentifiedRow(itemRows, 'Drinks container', 'Yes')
      }
      if (item.isReusable === true) v4PushIdentifiedRow(itemRows, 'Reusable', 'Yes')
      if (item.isReusable === false) v4PushIdentifiedRow(itemRows, 'Reusable', 'No')
      if (item.isOwnCostRecycling) v4PushIdentifiedRow(itemRows, 'Own-cost recycling', 'Yes')
      if (item.isCommercialWaste) v4PushIdentifiedRow(itemRows, 'Commercial waste', 'Yes')
      if (item.isPublicBins) v4PushIdentifiedRow(itemRows, 'Public bins', 'Yes')
      if (item.activity) {
        v4PushIdentifiedRow(itemRows, 'Activity', v4ActivityValueLabels[item.activity] || item.activity)
      }
      if (item.websiteAddress) {
        v4PushIdentifiedRow(itemRows, 'Website', item.websiteAddress)
      }
      var packagingTypeDetermined = !!(item.packagingType || item.activity || item.isDrinksContainer || item.isReusable || item.isOwnCostRecycling || item.isCommercialWaste || item.isPublicBins)
      if (packagingTypeDetermined) {
        var packagingType = item.packagingType || v4DerivePackagingType(item, settings.producerSize)
        v4PushIdentifiedRow(
          itemRows,
          'Packaging type',
          v4PackagingTypeLabels[packagingType] || packagingType,
          { determined: true }
        )
      }
      if (v4ItemPackagingClassResolved(item)) {
        var classValue = (item.packagingClass === 'BLANK' || item.packagingClass === '')
          ? null
          : (v4PackagingClassLabels[item.packagingClass] || item.packagingClass)
        v4PushIdentifiedRow(itemRows, 'Packaging class', classValue, { determined: true })
        var functionLabels = {
          primary: 'Primary',
          secondary: 'Secondary',
          shipment: 'Shipment',
          tertiary: 'Tertiary',
          reusable: 'Reusable'
        }
        v4PushIdentifiedRow(
          itemRows,
          'Packaging function',
          item.packagingFunction ? (functionLabels[item.packagingFunction] || item.packagingFunction) : null,
          { determined: true }
        )
      }
      if (itemRows.length > 1) {
        sections.push({ title: 'Item ' + (index + 1), rows: itemRows })
      }
    })

    var recyclabilityRows = []
    if (data['self-managed-collection-source'] || data['v4-self-managed-done']) {
      var sourceLabel = data['self-managed-collection-source'] === 'from-consumers'
        ? 'From consumers (CW)'
        : (data['self-managed-collection-source'] === 'on-site' ? 'On site (OW)' : null)
      v4PushIdentifiedRow(recyclabilityRows, 'Self-managed collection', sourceLabel)
      v4PushIdentifiedRow(recyclabilityRows, 'Collected from', v4NationLabel(data['self-managed-nation-collected']))
      v4PushIdentifiedRow(recyclabilityRows, 'Stayed in nation', v4YesNoLabel(data['self-managed-stayed-in-nation']))
      if (data['self-managed-stayed-in-nation'] === 'no') {
        v4PushIdentifiedRow(recyclabilityRows, 'Sent to', v4NationLabel(data['self-managed-nation-sent']))
      } else if (data['self-managed-stayed-in-nation'] === 'yes') {
        v4PushIdentifiedRow(recyclabilityRows, 'Sent to', v4NationLabel(data['self-managed-nation-collected']))
      }
    }
    v4PushIdentifiedRow(recyclabilityRows, 'Medical products', v4YesNoLabel(data['medical-products']))
    v4PushIdentifiedRow(recyclabilityRows, 'Medical required red', v4YesNoLabel(data['medical-required-red']))
    v4RamAssessmentSteps.forEach(function (step) {
      v4PushIdentifiedRow(recyclabilityRows, step.heading.replace(/\?$/, ''), v4YesNoLabel(data[step.sessionKey]))
    })
    if (data['recyclability-result'] || data['v4-recyclability-done'] === true) {
      v4PushIdentifiedRow(recyclabilityRows, 'Recyclability result', data['recyclability-result'], { determined: true })
    }
    if (data['v4-recyclability-done'] === true) {
      v4PushIdentifiedRow(recyclabilityRows, 'Assessment done', 'Yes')
    }
    if (recyclabilityRows.length) {
      sections.push({ title: 'Recycling assessment', rows: recyclabilityRows })
    }

    return sections
  }

  router.use(function (req, res, next) {
    if (tag !== 'v5') return next()
    var prefix = '/pom/report-creator/v5/'
    var url = req.url || ''
    var qIndex = url.indexOf('?')
    var pathname = qIndex === -1 ? url : url.slice(0, qIndex)
    var query = qIndex === -1 ? '' : url.slice(qIndex)
    if (pathname.indexOf(prefix) !== 0) return next()
    var rest = pathname.slice(prefix.length)
    if (!rest || rest.indexOf('/') !== -1) return next()
    var nested = v4UrlPath(rest)
    if (nested === rest) return next()
    if (req.method === 'GET' || req.method === 'HEAD') {
      return res.redirect(301, '/' + reportCreatorV4Base + '/' + nested + query)
    }
    req.url = prefix + nested + query
    next()
  })

  router.use('/pom/report-creator/' + tag, function (req, res, next) {
    res.locals.v4ReportCreator = true
    res.locals.reportCreatorViewRoot = reportCreatorV4View
    res.locals.v4Href = v4Href
    v4SetReportCrumbText(req, res)
    try {
      res.locals.v4IdentifiedValues = v4BuildIdentifiedValues(req)
    } catch (err) {
      res.locals.v4IdentifiedValues = []
    }
    if (v4IsSmallProducer(req)) {
      var routeSlug = v4RouteSlugFromReq(req)
      if (routeSlug && v4SmallProducerBlockedPackagingTypeSlugs.indexOf(routeSlug) !== -1) {
        return res.redirect(v4Href(v5SkipToWhich() ? 'which-drinks-containers' : 'drinks-containers-v2'))
      }
      if (routeSlug && v4SmallProducerBlockedRecyclingSlugs().indexOf(routeSlug) !== -1) {
        return res.redirect(v4Href('task-list'))
      }
    }
    next()
  })

  var v4PackagingClassSteps = [
    {
      classCode: 'P1',
      slug: 'primary-packaging',
      whichSlug: 'which-primary-packaging',
      sessionKey: 'v4-primary-packaging-any',
      fieldName: 'primary-packaging-items'
    },
    {
      classCode: 'P2',
      slug: 'secondary-packaging',
      whichSlug: 'which-secondary-packaging',
      sessionKey: 'v4-secondary-packaging-any',
      fieldName: 'secondary-packaging-items'
    },
    {
      classCode: 'P3',
      slug: 'shipment-packaging',
      whichSlug: 'which-shipment-packaging',
      sessionKey: 'v4-shipment-packaging-any',
      fieldName: 'shipment-packaging-items'
    },
    {
      classCode: 'P4',
      slug: 'tertiary-packaging',
      whichSlug: 'which-tertiary-packaging',
      sessionKey: 'v4-tertiary-packaging-any',
      fieldName: 'tertiary-packaging-items'
    },
    {
      classCode: 'P5',
      slug: 'reusable-packaging-class',
      whichSlug: 'which-reusable-packaging-class',
      sessionKey: 'v4-reusable-packaging-class-any',
      fieldName: 'reusable-packaging-class-items'
    }
  ]

  function v4DerivePackagingType (item, producerSize) {
    if (item.activity === 'marketplace') return 'OM'
    if (item.isOwnCostRecycling) {
      if (item.selfManagedCollectionSource === 'on-site') return 'OW'
      return 'CW'
    }
    if (producerSize === 'small') {
      if (item.isDrinksContainer) return 'HDC'
      return 'SP'
    }
    if (item.isReusable) return 'RU'
    if (item.isDrinksContainer) return 'HDC'
    if (item.isPublicBins) return 'PB'
    if (item.isCommercialWaste) return 'NH'
    return 'HH'
  }

  function v4ApplyPackagingTypes (req) {
    var settings = v4EnsureSettings(req)
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      item.packagingType = v4DerivePackagingType(item, settings.producerSize)
    })
    req.session.data['v4-items'] = items
  }

  function v4AssignPackagingClass (item, classCode) {
    item.packagingClass = classCode
    delete item.packagingClassDerived
    var functionMap = {
      P1: 'primary',
      P2: 'secondary',
      P3: 'shipment',
      P4: 'tertiary',
      P5: 'reusable'
    }
    if (functionMap[classCode]) {
      item.packagingFunction = functionMap[classCode]
    } else {
      delete item.packagingFunction
    }
  }

  function v4AllowedClassesForItem (item) {
    return v4ClassOptions(item)
  }

  function v4ItemsEligibleForClassCode (items, classCode) {
    return items.filter(function (item) {
      if (v4ItemPackagingClassResolved(item)) return false
      return v4ClassOptions(item).indexOf(classCode) !== -1
    })
  }

  function v4AutoAssignDerivedClasses (req) {
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      if (v4ItemPackagingClassResolved(item)) return
      var options = v4ClassOptions(item)
      if (options.length === 0) {
        item.packagingClass = 'BLANK'
        delete item.packagingFunction
        item.packagingClassDerived = true
      } else if (options.length === 1) {
        v4AssignPackagingClass(item, options[0])
        item.packagingClassDerived = true
      }
    })
    req.session.data['v4-items'] = items
  }

  function v4FinalizeDerivedClasses (req) {
    v4ApplyPackagingTypes(req)
    v4AutoAssignDerivedClasses(req)
    if (req.session.data['v4-class-journey-done'] !== true) return
    var items = v4EnsureItems(req)
    var changed = false
    items.forEach(function (item) {
      if (v4ItemPackagingClassResolved(item)) return
      item.packagingClass = 'BLANK'
      delete item.packagingFunction
      item.packagingClassDerived = true
      changed = true
    })
    if (changed) req.session.data['v4-items'] = items
  }

  function v4AutoAssignSingleOptionClasses (req) {
    return v4AutoAssignDerivedClasses(req)
  }

  function v4PackagingClassComplete (items) {
    return items.length > 0 && items.every(function (item) {
      return v4ItemPackagingClassResolved(item)
    })
  }

  function v4ContinuePackagingClassJourney (req, res) {
    var items = v4EnsureItems(req)
    if (v4PackagingClassComplete(items)) {
      req.session.data['v4-class-journey-done'] = true
      v4FinalizeDerivedClasses(req)
      return v4ContinueAfterSupplyUse(req, res)
    }
    var stepIdx = parseInt(req.session.data['v4-class-step-index'], 10)
    if (isNaN(stepIdx)) stepIdx = 0
    while (stepIdx < v4PackagingClassSteps.length) {
      var step = v4PackagingClassSteps[stepIdx]
      if (v4ItemsEligibleForClassCode(items, step.classCode).length) {
        req.session.data['v4-class-step-index'] = stepIdx
        var slug = v5SkipToWhich() ? step.whichSlug : step.slug
        return res.redirect(v4Href(slug))
      }
      stepIdx++
    }
    req.session.data['v4-class-journey-done'] = true
    v4FinalizeDerivedClasses(req)
    return v4ContinueAfterSupplyUse(req, res)
  }

  function v4StartPackagingClassJourney (req, res) {
    delete req.session.data['v4-class-journey-done']
    v4ApplyPackagingTypes(req)
    v4AutoAssignDerivedClasses(req)
    req.session.data['v4-class-step-index'] = 0
    return v4ContinuePackagingClassJourney(req, res)
  }

  function v4RedirectAfterPackagingClassStep (req, res, stepIndex) {
    req.session.data['v4-class-step-index'] = stepIndex + 1
    return v4ContinuePackagingClassJourney(req, res)
  }

  function v4EnsureSettings (req) {
    if (!req.session.data['v4-producer-size']) {
      req.session.data['v4-producer-size'] = 'large'
    }
    if (!Array.isArray(req.session.data['v4-registered-activities'])) {
      req.session.data['v4-registered-activities'] = v4DefaultRegisteredActivities.slice()
    }
    v4EnsureActivityDefaults(req)
    req.session.data['v4-registered-activities'] = v4GetConfirmedActivitySteps(req).map(function (step) {
      return step.value
    })
    return {
      producerSize: req.session.data['v4-producer-size'],
      registeredActivities: req.session.data['v4-registered-activities']
    }
  }

  function v4IsSmallProducer (req) {
    return v4EnsureSettings(req).producerSize === 'small'
  }

  var v4SmallProducerBlockedPackagingTypeSlugs = [
    'reusable',
    'which-items-reusable',
    'own-cost-recycling',
    'which-own-cost-recycling',
    'commercial-waste',
    'which-commercial-waste',
    'public-bins',
    'which-public-bins'
  ]

  function v4SmallProducerBlockedRecyclingSlugs () {
    var slugs = [
      'self-managed-collection-source',
      'self-managed-nation-collected',
      'self-managed-stayed-in-nation',
      'self-managed-nation-sent',
      'medical-products',
      'which-items-medical',
      'medical-required-red',
      'which-items-medical-required-red'
    ]
    v4RamAssessmentSteps.forEach(function (step) {
      slugs.push(step.slug, step.whichSlug)
    })
    return slugs
  }

  function v4RouteSlugFromReq (req) {
    var path = (req.originalUrl || req.url || '').split('?')[0]
    var prefix = '/' + reportCreatorV4Base + '/'
    if (path.indexOf(prefix) !== 0) return ''
    var rest = path.slice(prefix.length).replace(/-answer$/, '')
    var parts = rest.split('/').filter(Boolean)
    return parts[parts.length - 1] || ''
  }

  function v4PackagingTypeDone (req) {
    if (v4IsSmallProducer(req)) {
      var drinksAny = req.session.data['drinks-containers-any']
      if (drinksAny !== 'yes' && drinksAny !== 'no') return false
      if (drinksAny === 'no') return true
      var items = v4EnsureItems(req)
      return items.length > 0 && items.every(function (item) {
        return item.isDrinksContainer === true || item.isDrinksContainer === false
      })
    }
    return (
      (req.session.data['reusable'] === 'yes' || req.session.data['reusable'] === 'no') &&
      (req.session.data['drinks-containers-any'] === 'yes' || req.session.data['drinks-containers-any'] === 'no') &&
      (req.session.data['own-cost-recycling'] === 'yes' || req.session.data['own-cost-recycling'] === 'no') &&
      (req.session.data['commercial-waste'] === 'yes' || req.session.data['commercial-waste'] === 'no') &&
      (req.session.data['public-bins'] === 'yes' || req.session.data['public-bins'] === 'no')
    )
  }

  function v4PackagingTypeStarted (req) {
    if (v4IsSmallProducer(req)) {
      return req.session.data['drinks-containers-any'] === 'yes' || req.session.data['drinks-containers-any'] === 'no'
    }
    return (
      req.session.data['reusable'] === 'yes' || req.session.data['reusable'] === 'no' ||
      req.session.data['drinks-containers-any'] === 'yes' || req.session.data['drinks-containers-any'] === 'no' ||
      req.session.data['own-cost-recycling'] === 'yes' || req.session.data['own-cost-recycling'] === 'no' ||
      req.session.data['commercial-waste'] === 'yes' || req.session.data['commercial-waste'] === 'no' ||
      req.session.data['public-bins'] === 'yes' || req.session.data['public-bins'] === 'no'
    )
  }

  function v4PackagingTypeHref (req) {
    if (v4IsSmallProducer(req)) {
      return v5SkipToWhich() ? v4Href('which-drinks-containers') : v4Href('drinks-containers-v2')
    }
    return v5SkipToWhich() ? v4Href('which-items-reusable') : v4Href('reusable')
  }

  function v4SplitActivities (registeredActivities) {
    var registered = []
    var other = []
    v4AllActivities.forEach(function (activity) {
      if (registeredActivities.indexOf(activity.value) !== -1) {
        registered.push(activity)
      } else {
        other.push(activity)
      }
    })
    return { registered: registered, other: other }
  }

  function v4NormaliseSelectedIndexes (value) {
    if (!value) return []
    var list = Array.isArray(value) ? value : [value]
    return list.map(function (v) { return parseInt(v, 10) }).filter(function (n) { return !isNaN(n) })
  }

  function v5SkipToWhich () {
    return tag === 'v5'
  }

  function v5WhichSelection (raw) {
    var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
    return {
      none: v5SkipToWhich() && list.indexOf('none') !== -1,
      all: list.indexOf('all') !== -1,
      selected: v4NormaliseSelectedIndexes(raw),
      values: list.map(String)
    }
  }

  function v5ItemChosen (selection, index) {
    if (selection.none) return false
    return selection.all || selection.selected.indexOf(index) !== -1
  }

  function v4ApplySingleItemAndSave (req, items, applyFn) {
    if (v5SkipToWhich()) return false
    if (items.length !== 1) return false
    applyFn(items[0])
    req.session.data['v4-items'] = items
    return true
  }

  // Form fields can arrive as arrays when the same name appears twice (e.g. conditional
  // reveals). String(['', '5000']) becomes ',5000' — strip leading commas / pick a value.
  function v4ReadNumericField (value) {
    var raw = value
    if (Array.isArray(raw)) {
      raw = raw.map(function (entry) { return String(entry == null ? '' : entry).trim() })
        .filter(function (entry) { return entry !== '' })
        .pop() || ''
    }
    return String(raw == null ? '' : raw).trim().replace(/^,+/, '')
  }

  function v4ComputeUnitTotalKg (perUnitRaw, weightUnit, countRaw) {
    var perUnitValue = v4ReadNumericField(perUnitRaw)
    var countValue = v4ReadNumericField(countRaw)
    if (!perUnitValue || !countValue) return ''
    var perUnit = parseFloat(perUnitValue.replace(/,/g, '')) || 0
    var count = parseFloat(countValue.replace(/,/g, '')) || 0
    var total = (weightUnit === 'kg' ? perUnit : perUnit / 1000) * count
    return String(Math.round(total * 1000000) / 1000000)
  }

  function v4ReadWeight (data) {
    var mode = data['weight-mode'] || 'total'
    if (mode === 'unit') {
      var perUnitRaw = v4ReadNumericField(data['weight-per-unit'])
      var countRaw = v4ReadNumericField(data['weight-units-count'])
      var weightUnit = data['weight-unit'] === 'kg' ? 'kg' : 'g'
      return {
        weight: v4ComputeUnitTotalKg(perUnitRaw, weightUnit, countRaw),
        weightPerUnit: perUnitRaw,
        weightUnits: countRaw,
        weightMode: 'unit'
      }
    }
    return {
      weight: v4ReadNumericField(data['weight-total']),
      weightPerUnit: '',
      weightUnits: '',
      weightMode: 'total'
    }
  }

  function v4ReadWeightInput (req) {
    var data = req.session.data || {}
    var body = req.body || {}
    var merged = {}
    ;['weight-mode', 'weight-total', 'weight-per-unit', 'weight-units-count', 'weight-unit'].forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(body, key)) {
        merged[key] = body[key]
      } else if (data[key] !== undefined) {
        merged[key] = data[key]
      }
    })
    return v4ReadWeight(merged)
  }

  function v4ClearWeightFields (req) {
    delete req.session.data['weight-mode']
    delete req.session.data['weight-total']
    delete req.session.data['weight-per-unit']
    delete req.session.data['weight-units-count']
    delete req.session.data['weight-unit']
    delete req.session.data['drinks-units']
    delete req.session.data['packaging-activity']
    delete req.session.data['website-address']
    delete req.session.data['packaging-function']
    delete req.session.data['apply-function-to-all']
    delete req.session.data['material-type']
    delete req.session.data['component-material']
  }

  function v4RenderActivityPage (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      if (!items.length) {
        return res.redirect(v4Href('task-list'))
      }
      idx = 0
      req.session.data['v4-activity-index'] = 0
    }
    v4ClearWeightFields(req)
    // With multiple items, never pre-select — each item needs a fresh answer
    if (items.length > 1) {
      delete req.session.data['packaging-activity']
      delete req.session.data['website-address']
    } else if (items[idx].activity) {
      req.session.data['packaging-activity'] = items[idx].activity
      if (items[idx].activity === 'marketplace' && items[idx].websiteAddress) {
        req.session.data['website-address'] = items[idx].websiteAddress
      }
    }
    var settings = v4EnsureSettings(req)
    var activities = v4SplitActivities(settings.registeredActivities)
    var selectedActivity = req.session.data['packaging-activity']
    var preselect = items.length === 1
    var otherActivitiesOpen = preselect && activities.other.some(function (activity) {
      return activity.value === selectedActivity
    })

    function toRadioItem (activity) {
      var item = {
        value: activity.value,
        text: activity.text,
        hint: { text: activity.hint },
        checked: preselect && selectedActivity === activity.value
      }
      if (activity.value === 'marketplace') {
        item.conditional = { html: 'marketplace' }
      }
      return item
    }

    return res.render(v4View('packaging-activity'), {
      items: items,
      itemName: items[idx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length,
      registeredActivityItems: activities.registered.map(toRadioItem),
      otherActivityItems: activities.other.map(toRadioItem),
      otherActivitiesOpen: otherActivitiesOpen
    })
  }

  function v4AdvanceAfterMaterial (req, res) {
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    return v4StartWeightForItem(req, res, idx)
  }

  function v4ItemStatus (item) {
    if (item.done) return 'completed'
    if (item.activity || item.packagingFunction || item.material || item.weight ||
        (item.components && item.components.some(function (component) {
          return component.material || component.weight
        }))) {
      return 'in-progress'
    }
    return 'not-started'
  }

  function v4StartItemReporting (req, res, idx) {
    var items = v4EnsureItems(req)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    req.session.data['v4-activity-index'] = idx
    req.session.data['v4-current-item-index'] = idx
    v4ClearWeightFields(req)
    if (!items[idx].activity) {
      var supplyHref = v4SupplyActivitiesHref(req)
      return res.redirect(supplyHref || v4Href('task-list'))
    }
    if (!v4ItemPackagingClassResolved(items[idx])) {
      return res.redirect(v4Href('packaging-class-start'))
    }
    return res.redirect(v4Href('task-list'))
  }

  function v4ItemHasComponents (item) {
    return !!(item && item.hasComponents && item.components && item.components.length)
  }

  function v4ShowsDrinksWeightFields (item) {
    return !!(item && item.isDrinksContainer)
  }

  function v4HasWeightValue (weight) {
    if (weight === undefined || weight === null || weight === '') return false
    return true
  }

  function v4TargetHasWeight (target) {
    if (!target) return false
    if (target.weightMode === 'unit') return v4HasWeightValue(target.weightPerUnit)
    return v4HasWeightValue(target.weight)
  }

  function v4TargetHasItemCount (target) {
    if (!target || target.weightMode !== 'unit') return true
    return v4HasWeightValue(target.weightUnits)
  }

  function v4ItemHasDrinksUnits (item) {
    if (!item || !item.isDrinksContainer) return true
    return v4HasWeightValue(item.drinksUnits)
  }

  function v4ItemHasWeight (item) {
    if (v4ItemHasComponents(item)) {
      if (item.components.every(v4TargetHasWeight)) return true
      // Weights may have been saved on the parent item if the component index was missing
      return v4TargetHasWeight(item)
    }
    return v4TargetHasWeight(item)
  }

  function v4ItemHasItemCount (item) {
    if (v4ItemHasComponents(item)) {
      return item.components.every(v4TargetHasItemCount)
    }
    return v4TargetHasItemCount(item)
  }

  function v4PackagingMaterialWeightComplete (item) {
    return v4ItemHasMaterials(item) && v4ItemHasWeight(item) && v4ItemHasItemCount(item) && v4ItemHasDrinksUnits(item)
  }

  function v4FirstIncompletePackagingIndex (items) {
    for (var i = 0; i < items.length; i++) {
      if (!v4PackagingMaterialWeightComplete(items[i])) return i
    }
    return -1
  }

  function v4StartMaterialForItem (req, res, idx) {
    var items = v4EnsureItems(req)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    req.session.data['v4-current-item-index'] = idx
    delete req.session.data['v4-weight-comp-index']
    return res.redirect(v4Href('materials'))
  }

  function v4WeightContext (req) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) return null
    var item = items[idx]
    var weighingComponent = v4ItemHasComponents(item)
    var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
    var target = item
    var displayName = item.name
    var componentCurrent = null
    var componentTotal = null

    if (weighingComponent) {
      if (isNaN(cIdx) || cIdx < 0 || cIdx >= item.components.length) {
        cIdx = 0
        req.session.data['v4-weight-comp-index'] = 0
      }
      target = item.components[cIdx]
      displayName = target.name
      componentCurrent = cIdx + 1
      componentTotal = item.components.length
    } else {
      delete req.session.data['v4-weight-comp-index']
      cIdx = null
    }

    return {
      items: items,
      idx: idx,
      item: item,
      weighingComponent: weighingComponent,
      cIdx: cIdx,
      target: target,
      displayName: displayName,
      componentCurrent: componentCurrent,
      componentTotal: componentTotal
    }
  }

  function v4StartWeightForItem (req, res, idx) {
    var items = v4EnsureItems(req)
    var item = items[idx]
    req.session.data['v4-current-item-index'] = idx
    v4ClearWeightFields(req)
    if (v4ItemHasComponents(item)) {
      req.session.data['v4-weight-comp-index'] = 0
    } else {
      delete req.session.data['v4-weight-comp-index']
    }
    return res.redirect(v4Href('packaging-weight'))
  }

  function v4StartNumberForItem (req, res, idx) {
    var items = v4EnsureItems(req)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var item = items[idx]
    req.session.data['v4-current-item-index'] = idx
    delete req.session.data['weight-units-count']
    if (v4ItemHasComponents(item)) {
      var cIdx = item.components.findIndex(function (component) {
        return component.weightMode === 'unit' && !v4HasWeightValue(component.weightUnits)
      })
      if (cIdx < 0) cIdx = 0
      req.session.data['v4-weight-comp-index'] = cIdx
    } else {
      delete req.session.data['v4-weight-comp-index']
    }
    return res.redirect(v4Href('packaging-number'))
  }

  function v4StartDrinksUnitsForItem (req, res, idx) {
    var items = v4EnsureItems(req)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    req.session.data['v4-current-item-index'] = idx
    delete req.session.data['drinks-units']
    return res.redirect(v4Href('drinks-units'))
  }

  function v4ContinueAfterItemWeight (req, res) {
    var nextIdx = v4FirstIncompletePackagingIndex(v4EnsureItems(req))
    if (nextIdx < 0) {
      return res.redirect(v4Href('task-list'))
    }
    return v4StartMaterialForItem(req, res, nextIdx)
  }

  function v4ContinueAfterPackagingWeight (req, res) {
    var ctx = v4WeightContext(req)
    if (!ctx) {
      return res.redirect(v4Href('task-list'))
    }
    var item = ctx.item

    // Per-item weight needs a number of items/components before moving on
    if (ctx.target.weightMode === 'unit' && !v4HasWeightValue(ctx.target.weightUnits)) {
      return res.redirect(v4Href('packaging-number'))
    }

    // More components still need a weight
    if (v4ItemHasComponents(item)) {
      var nextComp = -1
      for (var c = 0; c < item.components.length; c++) {
        if (!v4TargetHasWeight(item.components[c])) {
          nextComp = c
          break
        }
        if (!v4TargetHasItemCount(item.components[c])) {
          req.session.data['v4-weight-comp-index'] = c
          return res.redirect(v4Href('packaging-number'))
        }
      }
      if (nextComp !== -1) {
        req.session.data['v4-weight-comp-index'] = nextComp
        v4ClearWeightFields(req)
        return res.redirect(v4Href('packaging-weight'))
      }
    }
    delete req.session.data['v4-weight-comp-index']

    // Drink containers need the dedicated units question after weight
    if (item.isDrinksContainer && !v4ItemHasDrinksUnits(item)) {
      return v4StartDrinksUnitsForItem(req, res, ctx.idx)
    }

    return v4ContinueAfterItemWeight(req, res)
  }

  function v4HandleComponentWeightAnswer (req, res, nextPath) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var comps = items[idx].components || []
    var weightUnit = String(req.session.data['weight-unit'] || (nextPath === 'component-weight-v2' ? 'g' : 'kg'))
    if (weightUnit !== 'g') weightUnit = 'kg'
    var weight
    if (req.session.data['weight-mode'] === 'unit' && weightUnit === 'g') {
      var enteredPerUnitRaw = v4ReadNumericField(req.session.data['weight-per-unit'])
      var unitsCountRaw = v4ReadNumericField(req.session.data['weight-units-count'])
      var enteredPerUnit = parseFloat(enteredPerUnitRaw.replace(/,/g, '')) || 0
      var unitsCount = parseFloat(unitsCountRaw.replace(/,/g, '')) || 0
      var totalKg = Math.round((enteredPerUnit / 1000) * unitsCount * 1000000) / 1000000
      weight = {
        weight: String(totalKg),
        weightPerUnit: enteredPerUnitRaw,
        weightUnits: unitsCountRaw,
        weightMode: 'unit'
      }
    } else {
      weight = v4ReadWeight(req.session.data)
    }
    if (!isNaN(cIdx) && cIdx >= 0 && cIdx < comps.length) {
      comps[cIdx].weight = weight.weight
      comps[cIdx].weightPerUnit = weight.weightPerUnit
      comps[cIdx].weightUnits = weight.weightUnits
      comps[cIdx].weightMode = weight.weightMode
      if (nextPath === 'component-weight-v2') {
        comps[cIdx].weightUnit = weightUnit
      }
      items[idx].components = comps
    }
    req.session.data['v4-items'] = items
    return v4ContinueAfterPackagingWeight(req, res)
  }

  function v4ItemHasMaterials (item) {
    if (v4ItemHasComponents(item)) {
      return item.components.every(function (component) { return !!component.material })
    }
    return !!item.material
  }

  function v4ContinueAfterFunction (req, res, idx) {
    var items = v4EnsureItems(req)
    if (items.every(function (item) { return !!item.packagingFunction })) {
      return res.redirect(v4Href('task-list'))
    }
    var nextIdx = idx + 1
    while (nextIdx < items.length && items[nextIdx].packagingFunction) {
      nextIdx++
    }
    if (nextIdx < items.length) {
      req.session.data['v4-activity-index'] = nextIdx
      req.session.data['v4-current-item-index'] = nextIdx
      return res.redirect(v4Href('packaging-function-v2'))
    }
    return res.redirect(v4Href('task-list'))
  }

  v4Get('how-to-classify')

  v4Post('how-to-classify-answer', function (req, res) {
    v4EnsureSettings(req)
    return res.redirect(v4Href('task-list'))
  })

  var v4LargeReportingPeriods = [
    { value: '2025 July to December (H2)', text: '2025 July to December (H2)' },
    { value: '2026 January to June (H1)', text: '2026 January to June (H1)' },
    { value: '2026 July to December (H2)', text: '2026 July to December (H2)' }
  ]

  var v4SmallReportingPeriods = [
    { value: '2025', text: '2025' },
    { value: '2026', text: '2026' }
  ]

  var v4LegacyReportingPeriodMap = {
    'July to December 2025': '2025 July to December (H2)'
  }

  function v4ReportingPeriodOptions (producerSize) {
    return producerSize === 'small' ? v4SmallReportingPeriods : v4LargeReportingPeriods
  }

  function v4DefaultReportingPeriod (producerSize) {
    return producerSize === 'small' ? '2025' : '2025 July to December (H2)'
  }

  function v4ReportingPeriodRadioItems (producerSize, currentValue) {
    return v4ReportingPeriodOptions(producerSize).map(function (option) {
      return {
        value: option.value,
        text: option.text,
        checked: currentValue === option.value
      }
    })
  }

  function v4EnsureReportingPeriod (data, producerSize) {
    if (data['v4-reporting-period'] && v4LegacyReportingPeriodMap[data['v4-reporting-period']]) {
      data['v4-reporting-period'] = v4LegacyReportingPeriodMap[data['v4-reporting-period']]
    }
    var allowed = v4ReportingPeriodOptions(producerSize).map(function (option) {
      return option.value
    })
    if (!data['v4-reporting-period'] || allowed.indexOf(data['v4-reporting-period']) === -1) {
      data['v4-reporting-period'] = v4DefaultReportingPeriod(producerSize)
    }
  }

  function v4SaveReportingPeriodFromForm (req, producerSize) {
    var fieldName = producerSize === 'small' ? 'v4-reporting-period-small' : 'v4-reporting-period-large'
    var period = req.body[fieldName]
    var allowed = v4ReportingPeriodOptions(producerSize).map(function (option) {
      return option.value
    })
    if (allowed.indexOf(period) === -1) {
      period = v4DefaultReportingPeriod(producerSize)
    }
    req.session.data['v4-reporting-period'] = period
  }

  function v4ReportCrumbText (reportingPeriod, producerSize) {
    var period = reportingPeriod || v4DefaultReportingPeriod(producerSize)
    if (v4LegacyReportingPeriodMap[period]) {
      period = v4LegacyReportingPeriodMap[period]
    }
    if (producerSize === 'small') {
      return period + ' packaging report'
    }
    var match = period.match(/^(\d{4})\s+(.+?)\s+\(H[12]\)$/)
    if (match) {
      return match[1] + ' packaging report (' + match[2] + ')'
    }
    return '2025 packaging report (July to December)'
  }

  function v4SubmissionPeriodDisplay (reportingPeriod, producerSize) {
    var period = reportingPeriod || v4DefaultReportingPeriod(producerSize)
    if (v4LegacyReportingPeriodMap[period]) {
      period = v4LegacyReportingPeriodMap[period]
    }
    if (producerSize === 'small') {
      return {
        panelTitle: period + ' packaging report submitted',
        panelBody: period
      }
    }
    var match = period.match(/^(\d{4})\s+(.+?)\s+\((H[12])\)$/)
    if (match) {
      return {
        panelTitle: match[1] + ' packaging report submitted',
        panelBody: match[2] + ' (' + match[1] + '-' + match[3] + ')'
      }
    }
    return {
      panelTitle: '2025 packaging report submitted',
      panelBody: 'July to December (2025-H2)'
    }
  }

  function v4SetReportCrumbText (req, res) {
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var crumbText = v4ReportCrumbText(
      req.session.data['v4-reporting-period'],
      settings.producerSize
    )
    res.locals.v4ReportCrumbText = crumbText
    res.locals.v4DownloadFilename = v4CrumbTextToKebabCaseFilename(crumbText)
  }

  function v4CrumbTextToKebabCaseFilename (text) {
    var kebab = String(text || 'packaging-report')
      .replace(/[()]/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    return kebab + '.csv'
  }

  function v4SubmissionPeriodCode (reportingPeriod, producerSize) {
    var period = reportingPeriod || v4DefaultReportingPeriod(producerSize)
    if (v4LegacyReportingPeriodMap[period]) {
      period = v4LegacyReportingPeriodMap[period]
    }
    if (producerSize === 'small') {
      return String(period).trim()
    }
    var match = period.match(/^(\d{4})\s+.+\((H[12])\)$/)
    if (match) return match[1] + '-' + match[2]
    return '2025-H2'
  }

  function v4SchemaActivityCode (activity) {
    var map = {
      brand: 'SO',
      pack: 'PF',
      import: 'IM',
      empty: 'SE',
      hire: 'HL',
      marketplace: 'OM'
    }
    return map[activity] || ''
  }

  function v4SchemaMaterialCode (material) {
    var map = {
      aluminium: 'AL',
      glass: 'GL',
      steel: 'ST',
      wood: 'WD',
      paper: 'PC',
      fibre: 'FC',
      plastic: 'PL',
      'plastic-rigid': 'PL',
      'plastic-flexible': 'PL',
      other: 'OT'
    }
    return map[material] || ''
  }

  function v4SchemaRamCode (rating) {
    var map = {
      green: 'G',
      amber: 'A',
      red: 'R',
      'green-medical': 'G-M',
      'amber-medical': 'A-M',
      'red-medical': 'R-M'
    }
    return map[rating] || ''
  }

  function v4SchemaRowFromUnit (ctx, unit) {
    var item = unit.item
    var packagingType = item.packagingType || v4DerivePackagingType(item, ctx.producerSize)
    var packagingClass = item.packagingClass
    if (!packagingClass || packagingClass === 'BLANK') packagingClass = ''

    var material = unit.material || ''
    var materialCode = v4SchemaMaterialCode(material)
    var subtype = ''
    if (material === 'plastic-rigid') subtype = 'Rigid'
    else if (material === 'plastic-flexible') subtype = 'Flexible'

    var fromCountry = ''
    var toCountry = ''
    if (v4ItemIsSelfManaged(item)) {
      fromCountry = item.fromCountry || v4NationCode(ctx.data['self-managed-nation-collected']) || ''
      if (item.toCountry) {
        toCountry = item.toCountry
      } else if (ctx.data['self-managed-stayed-in-nation'] === 'yes') {
        toCountry = fromCountry
      } else {
        toCountry = v4NationCode(ctx.data['self-managed-nation-sent']) || ''
      }
    }

    var units = ''
    if (item.isDrinksContainer) {
      units = String(item.drinksUnits || unit.weightUnits || item.weightUnits || unit.drinksUnits || '')
    }

    var ramCode = ''
    if (ctx.producerSize === 'large' && v4ItemRecyclabilityRequired(item, ctx.producerSize)) {
      var rating = v4DeriveRamRatingForUnit(unit.source || item, item)
      if (!rating && unit.source && unit.source !== item) {
        rating = v4DeriveRamRatingForUnit(item, item)
      }
      if (!rating && ctx.assessmentDone) rating = 'red'
      ramCode = v4SchemaRamCode(rating)
    }

    return [
      ctx.organisationId,
      ctx.subsidiaryId,
      ctx.producerSize === 'small' ? 'S' : 'L',
      ctx.submissionPeriod,
      v4SchemaActivityCode(item.activity),
      packagingType,
      packagingClass,
      materialCode,
      subtype,
      fromCountry,
      toCountry,
      unit.weight != null && unit.weight !== '' ? String(unit.weight) : '',
      units,
      '',
      ramCode
    ]
  }

  function v4BuildPackagingSchemaRows (req) {
    v4ApplyPackagingTypes(req)
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var items = v4EnsureItems(req)
    var data = req.session.data || {}
    var ctx = {
      data: data,
      producerSize: settings.producerSize,
      organisationId: data['organisation-id'] || data['organisation_id'] || '482913',
      subsidiaryId: data['subsidiary-id'] || data['subsidiary_id'] || '',
      submissionPeriod: v4SubmissionPeriodCode(data['v4-reporting-period'], settings.producerSize),
      assessmentDone: data['v4-recyclability-done'] === true
    }

    var rows = []
    items.forEach(function (item) {
      if (item.hasComponents && item.components && item.components.length) {
        item.components.forEach(function (component) {
          rows.push(v4SchemaRowFromUnit(ctx, {
            item: item,
            material: component.material,
            weight: component.weight,
            weightUnits: component.weightUnits,
            drinksUnits: component.drinksUnits,
            source: component
          }))
        })
        return
      }
      rows.push(v4SchemaRowFromUnit(ctx, {
        item: item,
        material: item.material,
        weight: item.weight,
        weightUnits: item.weightUnits,
        drinksUnits: item.drinksUnits,
        source: item
      }))
    })
    return rows
  }

  function v4BuildPackagingReportCsv (req) {
    var rows = v4BuildPackagingSchemaRows(req)
    var csvLines = [PACKAGING_DATA_SCHEMA_HEADERS.map(escapeCsvCell).join(',')]
    rows.forEach(function (cells) {
      csvLines.push(cells.map(escapeCsvCell).join(','))
    })
    return '\uFEFF' + csvLines.join('\r\n')
  }

  function v4PlaybackDefaults (req) {
    var settings = v4EnsureSettings(req)
    var data = req.session.data
    v4EnsureReportingPeriod(data, settings.producerSize)
    if (data['v4-reporting-subsidiaries'] === undefined) {
      data['v4-reporting-subsidiaries'] = 'yes'
    }
    if (data['v4-subsidiary-count'] === undefined) {
      data['v4-subsidiary-count'] = '1'
    }
    // Previous return / account playback defaults for summary list rows (not radios)
    var previousDefaults = {
      'v4-previous-brand': 'yes',
      'v4-previous-pack': 'no',
      'v4-previous-import': 'yes',
      'v4-previous-empty': 'no',
      'v4-previous-hire': 'no',
      'v4-previous-marketplace': 'no'
    }
    Object.keys(previousDefaults).forEach(function (key) {
      if (data[key] === undefined) data[key] = previousDefaults[key]
    })

    // Radios start unselected — clear any leftover seeded answers
    if (!data['error-v4-products-same-as-last']) {
      ;[
        'v4-previous-drinks',
        'v4-previous-reusable',
        'v4-previous-own-cost',
        'v4-products-same-as-last'
      ].forEach(function (key) {
        delete data[key]
      })
    } else {
      ;[
        'v4-previous-drinks',
        'v4-previous-reusable',
        'v4-previous-own-cost'
      ].forEach(function (key) {
        delete data[key]
      })
    }

    function yesNo (key) {
      return data[key] === 'yes' ? 'Yes' : 'No'
    }

    return {
      producerSizeLabel: settings.producerSize === 'small' ? 'Small' : 'Large',
      reportingPeriod: data['v4-reporting-period'],
      activities: {
        brand: yesNo('v4-previous-brand'),
        pack: yesNo('v4-previous-pack'),
        import: yesNo('v4-previous-import'),
        empty: yesNo('v4-previous-empty'),
        hire: yesNo('v4-previous-hire'),
        marketplace: yesNo('v4-previous-marketplace')
      }
    }
  }

  router.get(v4Route('confirm-your-business-information'), function (req, res) {
    var playback = v4PlaybackDefaults(req)
    res.render(v4View('confirm-your-business-information'), playback)
  })

  v4Post('confirm-your-business-information-answer', function (req, res) {
    var value = req.body['v4-products-same-as-last'] || req.session.data['v4-products-same-as-last']
    delete req.session.data['error-v4-products-same-as-last']
    if (value !== 'yes' && value !== 'no') {
      req.session.data['error-v4-products-same-as-last'] = true
      delete req.session.data['v4-products-same-as-last']
      return res.redirect(v4Href('confirm-your-business-information'))
    }
    req.session.data['v4-products-same-as-last'] = value
    req.session.data['v4-confirm-business-information-done'] = true
    return res.redirect(v4Href('how-to-classify'))
  })

  var v4PackagingActivityQuestions = [
    {
      sessionKey: 'v4-previous-brand',
      label: 'Sell it under your own brand'
    },
    {
      sessionKey: 'v4-previous-pack',
      label: 'Fill or package goods made by someone else'
    },
    {
      sessionKey: 'v4-previous-import',
      label: 'Import it into the UK, but it is not your brand'
    },
    {
      sessionKey: 'v4-previous-empty',
      label: 'As empty packaging to another business'
    },
    {
      sessionKey: 'v4-previous-hire',
      label: 'Hire or loan it out for reuse'
    },
    {
      sessionKey: 'v4-previous-marketplace',
      label: 'Through an online marketplace that non-UK sellers use'
    }
  ]

  function v4RenderChangePackagingActivitiesPage (req, res) {
    v4EnsureActivityDefaults(req)
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var returnTo = String(req.query.returnTo || 'confirm-your-business-information').trim()
    if (returnTo.indexOf('/') !== -1) returnTo = 'confirm-your-business-information'
    var activitiesSaved = !!req.session.data['v4-packaging-activities-saved']
    delete req.session.data['v4-packaging-activities-saved']
    var currentPeriod = req.session.data['v4-reporting-period']
    res.render(v4View('change-how-you-supply-packaging'), {
      returnTo: returnTo,
      returnToHref: v4Href(returnTo),
      activitiesSaved: activitiesSaved,
      activityQuestions: v4PackagingActivityQuestions,
      largeReportingPeriodItems: v4ReportingPeriodRadioItems('large', currentPeriod),
      smallReportingPeriodItems: v4ReportingPeriodRadioItems('small', currentPeriod)
    })
  }

  router.get(v4Route('change-how-you-supply-packaging'), v4RenderChangePackagingActivitiesPage)

  v4Post('change-how-you-supply-packaging-answer', function (req, res) {
    v4EnsureSettings(req)
    var producerSize = req.body['v4-producer-size'] === 'small' ? 'small' : 'large'
    req.session.data['v4-producer-size'] = producerSize
    v4SaveReportingPeriodFromForm(req, producerSize)
    v4PackagingActivityQuestions.forEach(function (question) {
      req.session.data[question.sessionKey] = req.body[question.sessionKey] === 'yes' ? 'yes' : 'no'
    })
    req.session.data['v4-packaging-activities-saved'] = true
    var returnTo = String(req.body['return-to'] || 'confirm-your-business-information').trim()
    if (returnTo.indexOf('/') !== -1) returnTo = 'confirm-your-business-information'
    if (returnTo === 'account-management') {
      return res.redirect('/3r/account-management')
    }
    return res.redirect(v4Href('change-how-you-supply-packaging?returnTo=' + encodeURIComponent(returnTo)))
  })

  if (tag === 'v5') {
    router.get(['/pom', '/pom/', '/pom/index'], function (req, res) {
      res.locals.v4ReportCreator = true
      res.locals.reportCreatorViewRoot = reportCreatorV4View
      res.locals.v4Href = v4Href
      v4SetReportCrumbText(req, res)
      res.render('3r/pom/index')
    })

    router.post(['/pom', '/pom/', '/pom/index'], function (req, res) {
      v4EnsureSettings(req)
      return res.redirect(v4Href('confirm-your-business-information'))
    })
  }

  router.get('/pom/report-creator/' + tag, function (req, res) {
    if (tag === 'v5') return res.redirect(301, `/${version}/pom`)
    v4SetReportCrumbText(req, res)
    res.locals.v4ReportCreator = true
    res.locals.reportCreatorViewRoot = reportCreatorV4View
    res.render('3r/pom/index', {
      startContinueAction: '/' + reportCreatorV4Base + '/start-answer'
    })
  })

  router.get(v4Route('start'), function (req, res) {
    if (tag === 'v5') return res.redirect(301, `/${version}/pom`)
    v4SetReportCrumbText(req, res)
    res.locals.v4ReportCreator = true
    res.locals.reportCreatorViewRoot = reportCreatorV4View
    res.render('3r/pom/index', {
      startContinueAction: '/' + reportCreatorV4Base + '/start-answer'
    })
  })

  router.post(v4Route('start-answer'), function (req, res) {
    v4EnsureSettings(req)
    return res.redirect(v4Href('confirm-your-business-information'))
  })

  router.get(v4Route('list-items'), function (req, res) {
    res.render(v4View('list-items'), {
      items: v4EnsureItems(req)
    })
  })

  v4Post('list-items-add', function (req, res) {
    var items = v4EnsureItems(req)
    var name = String(req.body['item-name'] || '').trim()
    delete req.session.data['error-item-name']
    if (!name) {
      req.session.data['error-item-name'] = true
      return res.redirect(v4Href('list-items'))
    }
    items.push({
      name: name,
      done: false,
      hasComponents: false,
      components: [],
      isDrinksContainer: false
    })
    req.session.data['v4-items'] = items
    delete req.session.data['item-name']
    return res.redirect(v4Href('list-items'))
  })

  router.get(v4Route('list-items-remove'), function (req, res) {
    var items = v4EnsureItems(req)
    var index = parseInt(req.query.index, 10)
    if (!isNaN(index) && index >= 0 && index < items.length) {
      items.splice(index, 1)
      req.session.data['v4-items'] = items
    }
    return res.redirect(v4Href('list-items'))
  })

  router.get(v4Route('list-items-add-data'), function (req, res) {
    var items = v4ItemsFromPackagingTestData()
    req.session.data['v4-items'] = items
    delete req.session.data['error-item-name']
    if (items.some(function (item) { return item.hasComponents })) {
      req.session.data['any-separate-components'] = 'yes'
    } else {
      delete req.session.data['any-separate-components']
    }
    var returnTo = String(req.query.returnTo || '').trim()
    if (returnTo === 'separate-components') {
      return res.redirect(v4Href('separate-components'))
    }
    return res.redirect(v4Href('list-items'))
  })

  v4Post('list-items-answer', function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) {
      req.session.data['error-item-name'] = true
      return res.redirect(v4Href('list-items'))
    }
    delete req.session.data['error-item-name']
    return res.redirect(v4Href('any-separate-components'))
  })

  router.get(v4Route('which-self-managed-waste'), function (req, res) {
    if (req.session.data['v4-previous-own-cost'] !== 'yes') {
      return res.redirect(v4Href('any-separate-components'))
    }
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    var allSelected = items.length > 0 && items.every(function (item) { return !!item.isOwnCostRecycling })
    res.render(v4View('which-packaging-disposal'), {
      items: items,
      allSelected: allSelected,
      noneSelected: req.session.data['own-cost-recycling'] === 'no',
      heading: 'Which of your packaging is self-managed waste?',
      slug: 'which-self-managed-waste',
      itemFlag: 'isOwnCostRecycling',
      fieldName: 'self-managed-waste-items'
    })
  })

  v4Post('which-self-managed-waste-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var raw = req.body['self-managed-waste-items']
    var sel = v5WhichSelection(raw)
    items.forEach(function (item, i) {
      var selectedNow = v5ItemChosen(sel, i)
      item.isOwnCostRecycling = selectedNow
      if (!selectedNow) {
        delete item.selfManagedCollectionSource
        delete item.fromCountry
        delete item.toCountry
      }
    })
    req.session.data['v4-items'] = items
    req.session.data['own-cost-recycling'] = items.some(function (item) {
      return !!item.isOwnCostRecycling
    }) ? 'yes' : 'no'
    delete req.session.data['v4-self-managed-done']
    if (!v4HasSelfManagedItems(req)) {
      delete req.session.data['self-managed-collection-source']
      delete req.session.data['self-managed-nation-collected']
      delete req.session.data['self-managed-stayed-in-nation']
      delete req.session.data['self-managed-nation-sent']
    }
    return res.redirect(v4Href('any-separate-components'))
  })

  function v4ContinueAfterReusable (req, res) {
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-drinks-containers'))
    }
    return res.redirect(v4Href('drinks-containers-v2'))
  }

  function v4ContinueAfterDrinks (req, res) {
    if (v4IsSmallProducer(req)) {
      return res.redirect(v4Href('task-list'))
    }
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-own-cost-recycling'))
    }
    return res.redirect(v4Href('own-cost-recycling'))
  }

  router.get(v4Route('drinks-containers'), function (req, res) {
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-drinks-containers'))
    }
    var items = v4EnsureItems(req)
    var drinksItems = items.map(function (item, i) {
      return {
        value: String(i),
        text: item.name,
        checked: !!item.isDrinksContainer
      }
    })
    res.render(v4View('drinks-containers'), {
      items: items,
      drinksItems: drinksItems
    })
  })

  v4Post('drinks-containers-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var selected = v4NormaliseSelectedIndexes(req.body['drinks-items'])
    items.forEach(function (item, i) {
      item.isDrinksContainer = selected.indexOf(i) !== -1
    })
    req.session.data['v4-items'] = items
    return res.redirect(v4Href('separate-components'))
  })

  router.get(v4Route('drinks-containers-v2'), function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-drinks-containers'))
    }
    res.render(v4View('drinks-containers-v2'), {
      items: items
    })
  })

  v4Post('drinks-containers-v2-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var isYes = req.session.data['drinks-containers-any'] === 'yes'
    if (isYes) {
      if (v4ApplySingleItemAndSave(req, items, function (item) {
        item.isDrinksContainer = true
      })) {
        return v4ContinueAfterDrinks(req, res)
      }
      return res.redirect(v4Href('which-drinks-containers'))
    }
    items.forEach(function (item) {
      item.isDrinksContainer = false
      delete item.drinksUnits
    })
    req.session.data['v4-items'] = items
    return v4ContinueAfterDrinks(req, res)
  })

  router.get(v4Route('which-drinks-containers'), function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    if (v4ApplySingleItemAndSave(req, items, function (item) {
      item.isDrinksContainer = true
    })) {
      return v4ContinueAfterDrinks(req, res)
    }
    var allSelected = items.length > 0 && items.every(function (item) { return item.isDrinksContainer })
    res.render(v4View('which-drinks-containers'), {
      items: items,
      allSelected: allSelected,
      noneSelected: req.session.data['drinks-containers-any'] === 'no'
    })
  })

  v4Post('which-drinks-containers-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var sel = v5WhichSelection(req.body['drinks-items'])
    items.forEach(function (item, i) {
      var isDrinks = v5ItemChosen(sel, i)
      item.isDrinksContainer = isDrinks
      if (!isDrinks) {
        delete item.drinksUnits
      }
    })
    req.session.data['v4-items'] = items
    req.session.data['drinks-containers-any'] = items.some(function (item) {
      return !!item.isDrinksContainer
    }) ? 'yes' : 'no'
    return v4ContinueAfterDrinks(req, res)
  })

  if (v5SkipToWhich()) {
    router.get(v4Route('own-cost-recycling'), function (req, res) {
      return res.redirect(v4Href('which-own-cost-recycling'))
    })
  } else {
    v4Get('own-cost-recycling')
  }

  v4Post('own-cost-recycling-answer', function (req, res) {
    if (req.session.data['own-cost-recycling'] === 'yes') {
      var items = v4EnsureItems(req)
      if (v4ApplySingleItemAndSave(req, items, function (item) {
        item.isOwnCostRecycling = true
      })) {
        return res.redirect(v4Href('commercial-waste'))
      }
      return res.redirect(v4Href('which-own-cost-recycling'))
    }
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      item.isOwnCostRecycling = false
      delete item.selfManagedCollectionSource
      delete item.fromCountry
      delete item.toCountry
    })
    req.session.data['v4-items'] = items
    delete req.session.data['v4-self-managed-done']
    delete req.session.data['self-managed-collection-source']
    delete req.session.data['self-managed-nation-collected']
    delete req.session.data['self-managed-stayed-in-nation']
    delete req.session.data['self-managed-nation-sent']
    return res.redirect(v4Href('commercial-waste'))
  })

  router.get(v4Route('which-own-cost-recycling'), function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    if (v4ApplySingleItemAndSave(req, items, function (item) {
      item.isOwnCostRecycling = true
    })) {
      return res.redirect(v4Href('commercial-waste'))
    }
    var allSelected = items.length > 0 && items.every(function (item) { return item.isOwnCostRecycling })
    res.render(v4View('which-own-cost-recycling'), {
      items: items,
      allSelected: allSelected,
      noneSelected: req.session.data['own-cost-recycling'] === 'no'
    })
  })

  v4Post('which-own-cost-recycling-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var raw = req.body['own-cost-recycling-items']
    var sel = v5WhichSelection(raw)
    items.forEach(function (item, i) {
      var selectedNow = v5ItemChosen(sel, i)
      item.isOwnCostRecycling = selectedNow
      if (!selectedNow) {
        delete item.selfManagedCollectionSource
        delete item.fromCountry
        delete item.toCountry
      }
    })
    req.session.data['v4-items'] = items
    req.session.data['own-cost-recycling'] = items.some(function (item) {
      return !!item.isOwnCostRecycling
    }) ? 'yes' : 'no'
    delete req.session.data['v4-self-managed-done']
    if (!v4HasSelfManagedItems(req)) {
      delete req.session.data['self-managed-collection-source']
      delete req.session.data['self-managed-nation-collected']
      delete req.session.data['self-managed-stayed-in-nation']
      delete req.session.data['self-managed-nation-sent']
    }
    return res.redirect(v4Href((v5SkipToWhich() ? 'which-commercial-waste' : 'commercial-waste')))
  })

  var v4DisposalTypeSteps = [
    {
      sessionKey: 'commercial-waste',
      slug: 'commercial-waste',
      whichSlug: 'which-commercial-waste',
      heading: 'Is any of your packaging supplied to businesses and most likely to end up in commercial waste?',
      whichHeading: 'Which of your packaging is most likely to end up in commercial waste?',
      itemFlag: 'isCommercialWaste',
      fieldName: 'commercial-waste-items'
    },
    {
      sessionKey: 'public-bins',
      slug: 'public-bins',
      whichSlug: 'which-public-bins',
      heading: 'Is any of your packaging most likely to end up in public bins?',
      whichHeading: 'Which of your packaging is most likely to end up in public bins?',
      itemFlag: 'isPublicBins',
      fieldName: 'public-bins-items'
    }
  ]

  function v4RedirectAfterDisposalStep (req, res, stepIndex) {
    var next = v4DisposalTypeSteps[stepIndex + 1]
    if (next) {
      var slug = v5SkipToWhich() ? next.whichSlug : next.slug
      return res.redirect(v4Href(slug))
    }
    return res.redirect(v4Href('task-list'))
  }

  v4DisposalTypeSteps.forEach(function (step, stepIndex) {
    router.get(v4Route(step.slug), function (req, res) {
      if (v5SkipToWhich()) {
        return res.redirect(v4Href(step.whichSlug))
      }
      res.render(v4View('packaging-type-yes-no'), {
        heading: step.heading,
        slug: step.slug,
        sessionKey: step.sessionKey
      })
    })

    v4Post(step.slug + '-answer', function (req, res) {
      if (req.session.data[step.sessionKey] === 'yes') {
        var items = v4EnsureItems(req)
        if (v4ApplySingleItemAndSave(req, items, function (item) {
          item[step.itemFlag] = true
        })) {
          return v4RedirectAfterDisposalStep(req, res, stepIndex)
        }
        return res.redirect(v4Href(step.whichSlug))
      }
      var items = v4EnsureItems(req)
      items.forEach(function (item) {
        item[step.itemFlag] = false
      })
      req.session.data['v4-items'] = items
      return v4RedirectAfterDisposalStep(req, res, stepIndex)
    })

    router.get(v4Route(step.whichSlug), function (req, res) {
      if (!v5SkipToWhich() && req.session.data[step.sessionKey] !== 'yes') {
        return res.redirect(v4Href(step.slug))
      }
      var items = v4EnsureItems(req)
      if (!items.length) return res.redirect(v4Href('list-items'))
      if (v4ApplySingleItemAndSave(req, items, function (item) {
        item[step.itemFlag] = true
      })) {
        return v4RedirectAfterDisposalStep(req, res, stepIndex)
      }
      var allSelected = items.length > 0 && items.every(function (item) { return !!item[step.itemFlag] })
      res.render(v4View('which-packaging-disposal'), {
        items: items,
        allSelected: allSelected,
        noneSelected: req.session.data[step.sessionKey] === 'no',
        heading: step.whichHeading,
        slug: step.whichSlug,
        itemFlag: step.itemFlag,
        fieldName: step.fieldName
      })
    })

    v4Post(step.whichSlug + '-answer', function (req, res) {
      var items = v4EnsureItems(req)
      var sel = v5WhichSelection(req.body[step.fieldName])
      items.forEach(function (item, i) {
        item[step.itemFlag] = v5ItemChosen(sel, i)
      })
      req.session.data['v4-items'] = items
      req.session.data[step.sessionKey] = items.some(function (item) {
        return !!item[step.itemFlag]
      }) ? 'yes' : 'no'
      return v4RedirectAfterDisposalStep(req, res, stepIndex)
    })
  })

  v4ActivitySteps.forEach(function (step) {
    router.get(v4Route(step.slug), function (req, res) {
      if (v4SkipUnconfirmedActivity(req, res, step)) return
      var items = v4EnsureItems(req)
      if (!items.length) return res.redirect(v4Href('list-items'))
      if (v4ApplySingleItemAndSave(req, items, function (item) {
        item.activity = step.value
        if (step.value !== 'marketplace') {
          delete item.websiteAddress
        }
      })) {
        return v4RedirectAfterActivityStep(req, res, step)
      }
      var allSelected = items.length > 0 && items.every(function (item) {
        return item.activity === step.value
      })
      res.render(v4View('which-items-activity'), {
        items: items,
        allSelected: allSelected,
        noneSelected: req.session.data[step.slug + '-none'] === true,
        heading: step.heading,
        slug: step.slug,
        activityValue: step.value,
        fieldName: step.fieldName
      })
    })

    v4Post(step.slug + '-answer', function (req, res) {
      if (v4SkipUnconfirmedActivity(req, res, step)) return
      var items = v4EnsureItems(req)
      var sel = v5WhichSelection(req.body[step.fieldName])
      if (sel.none) req.session.data[step.slug + '-none'] = true
      else delete req.session.data[step.slug + '-none']
      items.forEach(function (item, i) {
        var isSelected = v5ItemChosen(sel, i)
        if (isSelected) {
          item.activity = step.value
          if (step.value !== 'marketplace') {
            delete item.websiteAddress
          }
        } else if (item.activity === step.value) {
          delete item.activity
          delete item.websiteAddress
        }
      })
      req.session.data['v4-items'] = items
      return v4RedirectAfterActivityStep(req, res, step)
    })
  })

  v4PackagingClassSteps.forEach(function (step, stepIndex) {
    var classView = reportCreatorV4View + '/how-you-supply-and-use-your-packaging/packaging-classes/'

    function v4PackagingClassPreviewEligible () {
      return [
        { item: { name: 'Example item A' }, index: 0 },
        { item: { name: 'Example item B' }, index: 1 },
        { item: { name: 'Example item C' }, index: 2 }
      ]
    }

    router.get(v4Route(step.slug), function (req, res) {
      var preview = req.query.preview === '1' || req.query.preview === 'true'
      if (preview) {
        if (v5SkipToWhich()) {
          return res.redirect(v4Href(step.whichSlug + '?preview=1'))
        }
        return res.render(classView + step.slug, { preview: true })
      }
      v4ApplyPackagingTypes(req)
      var items = v4EnsureItems(req)
      var eligible = v4ItemsEligibleForClassCode(items, step.classCode)
      if (!eligible.length) {
        return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
      }
      if (v5SkipToWhich()) {
        return res.redirect(v4Href(step.whichSlug))
      }
      if (eligible.length === 1) {
        v4AssignPackagingClass(eligible[0], step.classCode)
        req.session.data['v4-items'] = items
        return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
      }
      res.render(classView + step.slug)
    })

    v4Post(step.slug + '-answer', function (req, res) {
      var items = v4EnsureItems(req)
      var eligible = v4ItemsEligibleForClassCode(items, step.classCode)
      if (req.session.data[step.sessionKey] === 'yes') {
        if (eligible.length === 1) {
          v4AssignPackagingClass(eligible[0], step.classCode)
          req.session.data['v4-items'] = items
          return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
        }
        return res.redirect(v4Href(step.whichSlug))
      }
      return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
    })

    router.get(v4Route(step.whichSlug), function (req, res) {
      var preview = req.query.preview === '1' || req.query.preview === 'true'
      if (preview) {
        return res.render(classView + step.whichSlug, {
          eligibleItems: v4PackagingClassPreviewEligible(),
          allSelected: false,
          noneSelected: false,
          preview: true
        })
      }
      if (!v5SkipToWhich() && req.session.data[step.sessionKey] !== 'yes') {
        return res.redirect(v4Href(step.slug))
      }
      v4ApplyPackagingTypes(req)
      var items = v4EnsureItems(req)
      var eligible = v4ItemsEligibleForClassCode(items, step.classCode)
      if (!eligible.length) {
        return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
      }
      var displayItems = eligible.map(function (item) {
        return { item: item, index: items.indexOf(item) }
      })
      var allSelected = eligible.length > 0 && eligible.every(function (item) {
        return item.packagingClass === step.classCode
      })
      res.render(classView + step.whichSlug, {
        eligibleItems: displayItems,
        allSelected: allSelected,
        noneSelected: req.session.data[step.sessionKey] === 'no'
      })
    })

    v4Post(step.whichSlug + '-answer', function (req, res) {
      var items = v4EnsureItems(req)
      var eligible = v4ItemsEligibleForClassCode(items, step.classCode)
      var sel = v5WhichSelection(req.body[step.fieldName])
      eligible.forEach(function (item) {
        var i = items.indexOf(item)
        var isSelected = v5ItemChosen(sel, i)
        if (isSelected) {
          v4AssignPackagingClass(items[i], step.classCode)
        }
      })
      req.session.data['v4-items'] = items
      req.session.data[step.sessionKey] = sel.none ? 'no' : (eligible.some(function (item) {
        return item.packagingClass === step.classCode
      }) ? 'yes' : 'no')
      return v4RedirectAfterPackagingClassStep(req, res, stepIndex)
    })
  })

  router.get(v4Route('separate-components'), function (req, res) {
    var items = v4EnsureItems(req)
    var allSelected = items.length > 0 && items.every(function (item) { return item.hasComponents })
    var noneSelected = req.session.data['any-separate-components'] === 'no'
    var checkboxItems = []
    if (v5SkipToWhich()) {
      checkboxItems.push({
        value: 'none',
        text: 'None of it',
        behaviour: 'exclusive',
        checked: noneSelected
      })
    }
    checkboxItems.push(
      {
        value: 'all',
        text: 'All of it',
        behaviour: 'exclusive',
        checked: allSelected
      },
      { divider: 'Or, select all that apply' }
    )
    checkboxItems = checkboxItems.concat(items.map(function (item, i) {
      return {
        value: String(i),
        text: item.name,
        checked: !allSelected && !noneSelected && !!item.hasComponents
      }
    }))
    res.render(v4View('separate-components'), {
      checkboxItems: checkboxItems,
      items: items,
      allSelected: allSelected,
      noneSelected: noneSelected
    })
  })

  v4Post('separate-components-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var raw = req.body['separate-items']
    var sel = v5WhichSelection(raw)
    items.forEach(function (item, i) {
      var has = v5ItemChosen(sel, i)
      item.hasComponents = has
      if (!has) item.components = []
    })
    req.session.data['v4-items'] = items
    req.session.data['any-separate-components'] = items.some(function (item) { return item.hasComponents }) ? 'yes' : 'no'
    var any = items.some(function (item) { return item.hasComponents })
    if (!any) return res.redirect(v4Href('items-summary'))
    var firstWithComponents = items.findIndex(function (item) { return item.hasComponents })
    req.session.data['v4-add-components-index'] = firstWithComponents
    return res.redirect(v4Href('add-components'))
  })

  router.get(v4Route('any-separate-components'), function (req, res) {
    v4EnsureItems(req)
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('separate-components'))
    }
    res.render(v4View('any-separate-components'))
  })

  v4Post('any-separate-components-answer', function (req, res) {
    var answer = req.session.data['any-separate-components']
    var items = v4EnsureItems(req)
    if (answer === 'yes') {
      if (items.length === 1) {
        items[0].hasComponents = true
        req.session.data['v4-items'] = items
        req.session.data['v4-add-components-index'] = 0
        return res.redirect(v4Href('add-components'))
      }
      return res.redirect(v4Href('separate-components'))
    }
    items.forEach(function (item) {
      item.hasComponents = false
      item.components = []
    })
    req.session.data['v4-items'] = items
    return res.redirect(v4Href('items-summary'))
  })

  router.get(v4Route('add-components'), function (req, res) {
    var items = v4EnsureItems(req)
    var componentIndexes = []
    items.forEach(function (item, i) {
      if (item.hasComponents) componentIndexes.push(i)
    })
    if (!componentIndexes.length) {
      delete req.session.data['v4-add-components-index']
      return res.redirect(v4Href('items-summary'))
    }

    var requested = parseInt(req.query.item, 10)
    var currentIndex
    if (!isNaN(requested) && componentIndexes.indexOf(requested) !== -1) {
      currentIndex = requested
    } else {
      currentIndex = parseInt(req.session.data['v4-add-components-index'], 10)
      if (isNaN(currentIndex) || componentIndexes.indexOf(currentIndex) === -1) {
        currentIndex = componentIndexes[0]
      }
    }
    req.session.data['v4-add-components-index'] = currentIndex

    var progressCurrent = componentIndexes.indexOf(currentIndex) + 1
    res.render(v4View('add-components'), {
      currentItem: {
        index: currentIndex,
        name: items[currentIndex].name,
        components: items[currentIndex].components || []
      },
      progressCurrent: progressCurrent,
      progressTotal: componentIndexes.length
    })
  })

  v4Post('add-components-add', function (req, res) {
    var items = v4EnsureItems(req)
    var index = parseInt(req.body['item-index'], 10)
    var name = String(req.body['component-name'] || '').trim()
    delete req.session.data['error-component-name']
    if (!isNaN(index) && index >= 0 && index < items.length) {
      req.session.data['v4-add-components-index'] = index
    }
    if (!name) {
      req.session.data['error-component-name'] = true
      return res.redirect(v4Href('add-components'))
    }
    if (!isNaN(index) && index >= 0 && index < items.length) {
      if (!Array.isArray(items[index].components)) items[index].components = []
      items[index].components.push({ name: name })
      items[index].hasComponents = true
      req.session.data['v4-items'] = items
    }
    delete req.session.data['component-name']
    return res.redirect(v4Href('add-components'))
  })

  router.get(v4Route('add-components-remove-item'), function (req, res) {
    var items = v4EnsureItems(req)
    var index = parseInt(req.query.index, 10)
    if (!isNaN(index) && index >= 0 && index < items.length) {
      items[index].hasComponents = false
      items[index].components = []
      req.session.data['v4-items'] = items
    }
    var componentIndexes = []
    items.forEach(function (item, i) {
      if (item.hasComponents) componentIndexes.push(i)
    })
    if (!componentIndexes.length) {
      delete req.session.data['v4-add-components-index']
      return res.redirect(v4Href('items-summary'))
    }
    var next = componentIndexes.find(function (i) { return i > index })
    req.session.data['v4-add-components-index'] = next !== undefined ? next : componentIndexes[0]
    return res.redirect(v4Href('add-components'))
  })

  router.get(v4Route('add-components-remove'), function (req, res) {
    var items = v4EnsureItems(req)
    var itemIndex = parseInt(req.query.item, 10)
    var compIndex = parseInt(req.query.comp, 10)
    if (!isNaN(itemIndex) && itemIndex >= 0 && itemIndex < items.length) {
      var comps = items[itemIndex].components || []
      if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
        comps.splice(compIndex, 1)
        items[itemIndex].components = comps
        req.session.data['v4-items'] = items
      }
      req.session.data['v4-add-components-index'] = itemIndex
    }
    return res.redirect(v4Href('add-components'))
  })

  v4Post('add-components-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var currentIndex = parseInt(req.session.data['v4-add-components-index'], 10)
    var componentIndexes = []
    items.forEach(function (item, i) {
      if (item.hasComponents) componentIndexes.push(i)
    })
    var pos = componentIndexes.indexOf(currentIndex)
    if (pos !== -1 && pos < componentIndexes.length - 1) {
      req.session.data['v4-add-components-index'] = componentIndexes[pos + 1]
      return res.redirect(v4Href('add-components'))
    }
    delete req.session.data['v4-add-components-index']
    delete req.session.data['error-component-name']
    return res.redirect(v4Href('items-summary'))
  })

  router.get(v4Route('items-summary'), function (req, res) {
    res.render(v4View('items-summary'), {
      items: v4EnsureItems(req)
    })
  })

  router.get(v4Route('items-summary-remove'), function (req, res) {
    var items = v4EnsureItems(req)
    var index = parseInt(req.query.index, 10)
    if (!isNaN(index) && index >= 0 && index < items.length) {
      items.splice(index, 1)
      req.session.data['v4-items'] = items
    }
    return res.redirect(v4Href('items-summary'))
  })

  router.get(v4Route('items-summary-remove-component'), function (req, res) {
    var items = v4EnsureItems(req)
    var itemIndex = parseInt(req.query.item, 10)
    var compIndex = parseInt(req.query.comp, 10)
    if (!isNaN(itemIndex) && itemIndex >= 0 && itemIndex < items.length) {
      var comps = items[itemIndex].components || []
      if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
        comps.splice(compIndex, 1)
        items[itemIndex].components = comps
        if (!comps.length) items[itemIndex].hasComponents = false
        req.session.data['v4-items'] = items
      }
    }
    return res.redirect(v4Href('items-summary'))
  })

  v4Post('items-summary-answer', function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    return res.redirect(v4Href('task-list'))
  })

  router.get(v4Route('materials'), function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    var idx = v4FirstIncompletePackagingIndex(items)
    // When every item is complete (e.g. task list "Completed" link), reopen at the first item
    if (idx < 0) idx = 0
    req.session.data['v4-current-item-index'] = idx
    var item = items[idx]
    if (v4ItemHasMaterials(item) && !v4ItemHasWeight(item)) {
      return v4StartWeightForItem(req, res, idx)
    }
    if (v4ItemHasMaterials(item) && v4ItemHasWeight(item) && !v4ItemHasItemCount(item)) {
      return v4StartNumberForItem(req, res, idx)
    }
    if (v4ItemHasMaterials(item) && v4ItemHasWeight(item) && item.isDrinksContainer && !v4ItemHasDrinksUnits(item)) {
      return v4StartDrinksUnitsForItem(req, res, idx)
    }
    res.render(v4View('materials'), {
      item: item,
      itemIndex: idx,
      progressCurrent: idx + 1,
      progressTotal: items.length
    })
  })

  v4Post('materials-answer', function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      idx = v4FirstIncompletePackagingIndex(items)
      if (idx < 0) return res.redirect(v4Href('task-list'))
      req.session.data['v4-current-item-index'] = idx
    }
    var allowed = {
      aluminium: true,
      fibre: true,
      glass: true,
      paper: true,
      plastic: true,
      'plastic-flexible': true,
      'plastic-rigid': true,
      steel: true,
      wood: true,
      other: true
    }
    var data = req.session.data
    var item = items[idx]
    if (v4ItemHasComponents(item)) {
      item.components = item.components.map(function (component, c) {
        var field = 'material-item-' + idx + '-comp-' + c
        var value = String(data[field] || req.body[field] || '').trim()
        if (allowed[value]) {
          component.material = value
          if (value === 'other') {
            component.materialOther = String(data[field + '-other'] || req.body[field + '-other'] || '').trim()
          } else {
            delete component.materialOther
          }
        }
        return component
      })
      delete item.material
      delete item.materialOther
    } else {
      var field = 'material-item-' + idx
      var value = String(data[field] || req.body[field] || '').trim()
      if (allowed[value]) {
        item.material = value
        if (value === 'other') {
          item.materialOther = String(data[field + '-other'] || req.body[field + '-other'] || '').trim()
        } else {
          delete item.materialOther
        }
      }
    }
    items[idx] = item
    req.session.data['v4-items'] = items
    if (!v4ItemHasMaterials(item)) {
      return res.redirect(v4Href('materials'))
    }
    return v4StartWeightForItem(req, res, idx)
  })

  router.get(v4Route('packaging-activity'), function (req, res) {
    return res.redirect(v4SupplyUseActivitiesHref(req))
  })

  v4Post('packaging-activity-answer', function (req, res) {
    return res.redirect(v4SupplyUseActivitiesHref(req))
  })

  router.get(v4Route('packaging-function'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    res.render(v4View('packaging-function'), {
      itemName: items[idx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length
    })
  })

  v4Post('packaging-function-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    items[idx].packagingFunction = req.session.data['packaging-function']
    req.session.data['v4-items'] = items
    return v4ContinueAfterFunction(req, res, idx)
  })

  router.get(v4Route('packaging-class-start'), function (req, res) {
    return v4StartPackagingClassJourney(req, res)
  })

  router.get(v4Route('packaging-function-v2'), function (req, res) {
    return v4StartPackagingClassJourney(req, res)
  })

  v4Post('packaging-function-v2-answer', function (req, res) {
    return v4StartPackagingClassJourney(req, res)
  })

  router.get(v4Route('material-type'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    res.render(v4View('material-type'), {
      itemName: items[idx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length
    })
  })

  v4Post('material-type-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    items[idx].material = req.session.data['material-type']
    req.session.data['v4-items'] = items
    return v4AdvanceAfterMaterial(req, res)
  })

  router.get(v4Route('component-material'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    var cIdx = parseInt(req.session.data['v4-material-comp-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var comps = items[idx].components || []
    if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
      return res.redirect(v4Href('material-type'))
    }
    if (comps[cIdx].material) {
      req.session.data['component-material'] = comps[cIdx].material
    } else {
      delete req.session.data['component-material']
    }
    res.render(v4View('component-material'), {
      itemName: items[idx].name,
      componentName: comps[cIdx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length,
      componentCurrent: cIdx + 1,
      componentTotal: comps.length
    })
  })

  v4Post('component-material-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-activity-index'], 10)
    var cIdx = parseInt(req.session.data['v4-material-comp-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var comps = items[idx].components || []
    if (!isNaN(cIdx) && cIdx >= 0 && cIdx < comps.length) {
      comps[cIdx].material = req.session.data['component-material']
      items[idx].components = comps
      req.session.data['v4-items'] = items
    }
    cIdx = cIdx + 1
    if (cIdx < comps.length) {
      req.session.data['v4-material-comp-index'] = cIdx
      delete req.session.data['component-material']
      return res.redirect(v4Href('component-material'))
    }
    return v4AdvanceAfterMaterial(req, res)
  })

  function v4TaskHrefForStatus (status, startHref, nextHref) {
    if (status === 'cannot-start-yet' || status === 'not-required') return null
    if (status === 'in-progress') return nextHref || startHref
    return startHref
  }

  function v4WhichStepNeeded (req, yesKey, itemFlag) {
    if (req.session.data[yesKey] !== 'yes') return false
    var items = v4EnsureItems(req)
    if (items.length <= 1) return false
    return !items.some(function (item) { return !!item[itemFlag] })
  }

  function v4PackagingListStartHref () {
    return v4Href('list-items')
  }

  function v4NextPackagingListHref (req) {
    var items = v4EnsureItems(req)
    if (!items.length) return v4Href('list-items')

    var hasComponentsAnswer = items.some(function (item) {
      return item.hasComponents === true || item.hasComponents === false
    })
    if (hasComponentsAnswer) {
      var needingComponents = items.findIndex(function (item) {
        return item.hasComponents === true && (!item.components || !item.components.length)
      })
      if (needingComponents !== -1) {
        req.session.data['v4-add-components-index'] = needingComponents
        return v4Href('add-components')
      }
      return v4Href('items-summary')
    }

    var anyAnswer = req.session.data['any-separate-components']
    if (anyAnswer !== 'yes' && anyAnswer !== 'no') {
      return v5SkipToWhich() ? v4Href('separate-components') : v4Href('any-separate-components')
    }
    if (anyAnswer === 'yes') {
      if (!v5SkipToWhich() && items.length === 1) {
        req.session.data['v4-add-components-index'] = 0
        return v4Href('add-components')
      }
      return v4Href('separate-components')
    }
    return v4Href('items-summary')
  }

  function v4NextPackagingTypeHref (req) {
    var items = v4EnsureItems(req)

    if (v4IsSmallProducer(req)) {
      var drinksAnySmall = req.session.data['drinks-containers-any']
      if (drinksAnySmall !== 'yes' && drinksAnySmall !== 'no') {
        return v5SkipToWhich() ? v4Href('which-drinks-containers') : v4Href('drinks-containers-v2')
      }
      if (v4WhichStepNeeded(req, 'drinks-containers-any', 'isDrinksContainer')) {
        return v4Href('which-drinks-containers')
      }
      return v4PackagingTypeHref(req)
    }

    var reusable = req.session.data['reusable']
    if (reusable !== 'yes' && reusable !== 'no') {
      return v5SkipToWhich() ? v4Href('which-items-reusable') : v4Href('reusable')
    }
    if (v4WhichStepNeeded(req, 'reusable', 'isReusable')) return v4Href('which-items-reusable')

    var drinksAny = req.session.data['drinks-containers-any']
    if (drinksAny !== 'yes' && drinksAny !== 'no') {
      return v5SkipToWhich() ? v4Href('which-drinks-containers') : v4Href('drinks-containers-v2')
    }
    if (v4WhichStepNeeded(req, 'drinks-containers-any', 'isDrinksContainer')) {
      return v4Href('which-drinks-containers')
    }

    var ownCost = req.session.data['own-cost-recycling']
    if (ownCost !== 'yes' && ownCost !== 'no') {
      return v5SkipToWhich() ? v4Href('which-own-cost-recycling') : v4Href('own-cost-recycling')
    }
    if (v4WhichStepNeeded(req, 'own-cost-recycling', 'isOwnCostRecycling')) {
      return v4Href('which-own-cost-recycling')
    }

    for (var i = 0; i < v4DisposalTypeSteps.length; i++) {
      var step = v4DisposalTypeSteps[i]
      var answer = req.session.data[step.sessionKey]
      if (answer !== 'yes' && answer !== 'no') {
        return v5SkipToWhich() ? v4Href(step.whichSlug) : v4Href(step.slug)
      }
      if (v4WhichStepNeeded(req, step.sessionKey, step.itemFlag)) return v4Href(step.whichSlug)
    }

    return v4PackagingTypeHref(req)
  }

  function v4SupplyUseStartHref (req) {
    var steps = v4GetConfirmedActivitySteps(req)
    if (steps.length) return v4Href(steps[0].slug)
    return v4Href('packaging-class-start')
  }

  function v4NextPackagingClassHref (req) {
    v4ApplyPackagingTypes(req)
    var items = v4EnsureItems(req)
    if (v4PackagingClassComplete(items)) return v4Href('packaging-class-start')

    var stepIdx = parseInt(req.session.data['v4-class-step-index'], 10)
    if (isNaN(stepIdx) || stepIdx < 0) stepIdx = 0

    while (stepIdx < v4PackagingClassSteps.length) {
      var step = v4PackagingClassSteps[stepIdx]
      var eligible = v4ItemsEligibleForClassCode(items, step.classCode)
      if (!eligible.length) {
        stepIdx++
        continue
      }
      var answer = req.session.data[step.sessionKey]
      if (v5SkipToWhich()) return v4Href(step.whichSlug)
      if (answer === 'yes' && eligible.length > 1) return v4Href(step.whichSlug)
      return v4Href(step.slug)
    }

    return v4Href('packaging-class-start')
  }

  function v4NextSupplyUseHref (req) {
    if (!v4SupplyDone(req)) {
      var confirmed = v4GetConfirmedActivitySteps(req)
      if (!confirmed.length) return v4Href('packaging-class-start')
      var items = v4EnsureItems(req)
      var maxIdx = -1
      items.forEach(function (item) {
        if (!item.activity) return
        var idx = confirmed.findIndex(function (step) { return step.value === item.activity })
        if (idx > maxIdx) maxIdx = idx
      })
      var nextIdx = maxIdx + 1
      if (nextIdx < 0) nextIdx = 0
      if (nextIdx >= confirmed.length) nextIdx = confirmed.length - 1
      return v4Href(confirmed[nextIdx].slug)
    }
    return v4NextPackagingClassHref(req)
  }

  function v4RecyclabilityStartHref (req) {
    if (!v4AssessmentRequired(req)) return null
    if (v4HasSelfManagedItems(req)) return v4Href('self-managed-collection-source')
    if (v4RecyclabilityRequired(req)) {
      return v5SkipToWhich() ? v4Href('which-items-medical') : v4Href('medical-products')
    }
    return null
  }

  function v4NextRecyclabilityHref (req) {
    if (!v4AssessmentRequired(req)) return null

    if (v4HasSelfManagedItems(req) && !v4SelfManagedDone(req)) {
      var source = req.session.data['self-managed-collection-source']
      if (source !== 'from-consumers' && source !== 'on-site') {
        return v4Href('self-managed-collection-source')
      }
      if (!req.session.data['self-managed-nation-collected']) {
        return v4Href('self-managed-nation-collected')
      }
      var stayed = req.session.data['self-managed-stayed-in-nation']
      if (stayed !== 'yes' && stayed !== 'no') {
        return v4Href('self-managed-stayed-in-nation')
      }
      if (stayed === 'no' && !req.session.data['self-managed-nation-sent']) {
        return v4Href('self-managed-nation-sent')
      }
      return v4Href('self-managed-collection-source')
    }

    if (!v4RecyclabilityRequired(req)) return v4RecyclabilityStartHref(req)

    var medical = req.session.data['medical-products']
    if (v5SkipToWhich()) {
      if (medical !== 'yes' && medical !== 'no') return v4Href('which-items-medical')
      if (medical === 'yes') {
        var medicalRedV5 = req.session.data['medical-required-red']
        if (medicalRedV5 !== 'yes' && medicalRedV5 !== 'no') {
          return v4Href('which-items-medical-required-red')
        }
      }
    } else {
      if (medical !== 'yes' && medical !== 'no') return v4Href('medical-products')
      if (medical === 'yes') {
        var selectableMedical = v4EnsureItems(req).filter(function (item) {
          return !v4ItemIsSelfManaged(item)
        })
        if (selectableMedical.length > 1 && !selectableMedical.some(function (item) { return !!item.isMedical })) {
          return v4Href('which-items-medical')
        }
        var medicalRed = req.session.data['medical-required-red']
        if (medicalRed !== 'yes' && medicalRed !== 'no') return v4Href('medical-required-red')
        if (medicalRed === 'yes') {
          var redSelectable = v4MedicalRequiredRedSelectable(req)
          if (redSelectable.length > 1 && !redSelectable.some(function (entry) {
            return !!entry.item.medicalRequiredRed
          })) {
            return v4Href('which-items-medical-required-red')
          }
        }
      }
    }

    for (var i = 0; i < v4RamAssessmentSteps.length; i++) {
      var step = v4RamAssessmentSteps[i]
      var units = v4RamPackagingUnitsForStep(req, step)
      if (!units.length) continue
      var answer = req.session.data[step.sessionKey]
      if (v5SkipToWhich()) {
        if (answer !== 'yes' && answer !== 'no') return v4Href(step.whichSlug)
        continue
      }
      if (answer !== 'yes' && answer !== 'no') return v4Href(step.slug)
      if (answer === 'yes' && units.length > 1 && !units.some(function (unit) { return !!unit.checked })) {
        return v4Href(step.whichSlug)
      }
    }

    return v4RecyclabilityStartHref(req)
  }

  function v4SectionTasks (req) {
    var items = v4EnsureItems(req)
    var confirmBusinessInfoDone = req.session.data['v4-confirm-business-information-done'] === true
    var hasItems = items.length > 0
    var hasComponentsAnswer = items.some(function (item) {
      return item.hasComponents === true || item.hasComponents === false
    })
    var packagingListDone = hasItems && hasComponentsAnswer
    var materialWeightDone = hasItems && items.every(v4PackagingMaterialWeightComplete)
    var materialWeightStarted = items.some(function (item) {
      return v4ItemHasMaterials(item) || v4ItemHasWeight(item)
    })
    var isSmallProducer = v4IsSmallProducer(req)
    var packagingTypeDone = v4PackagingTypeDone(req)
    var packagingTypeStarted = v4PackagingTypeStarted(req)
    var supplyUseStarted =
      items.some(function (item) { return !!item.activity }) ||
      items.some(function (item) {
        return v4ItemPackagingClassResolved(item) && item.packagingClassDerived !== true
      })
    var supplyUseDone = v4SupplyUseDone(req)
    var assessmentRequired = v4AssessmentRequired(req)
    var recyclabilityDone = v4RecyclabilityDone(req)
    var recyclabilityStarted =
      req.session.data['self-managed-collection-source'] === 'from-consumers' ||
      req.session.data['self-managed-collection-source'] === 'on-site' ||
      req.session.data['v4-self-managed-done'] === true ||
      req.session.data['medical-products'] === 'yes' ||
      req.session.data['medical-products'] === 'no' ||
      req.session.data['cannot-be-recycled'] === 'yes' ||
      req.session.data['cannot-be-recycled'] === 'no' ||
      req.session.data['v4-recyclability-done'] === true
    var recyclabilityStatus
    if (!assessmentRequired) {
      recyclabilityStatus = materialWeightDone ? 'not-required' : 'cannot-start-yet'
    } else {
      recyclabilityStatus = status(recyclabilityDone, recyclabilityStarted, materialWeightDone && supplyUseDone)
    }

    function status (done, started, canStart) {
      if (done) return 'completed'
      if (!canStart) return 'cannot-start-yet'
      if (started) return 'in-progress'
      return 'not-started'
    }

    var packagingListStatus = status(packagingListDone, hasItems, confirmBusinessInfoDone)
    var packagingTypeStatus = status(packagingTypeDone, packagingTypeStarted, packagingListDone)
    var materialWeightStatus = status(materialWeightDone, materialWeightStarted, packagingTypeDone)
    var supplyUseStatus = status(supplyUseDone, supplyUseStarted, materialWeightDone)

    return [
      {
        id: 'confirm-business-information',
        name: 'Confirm your business information',
        href: v4Href('confirm-your-business-information'),
        status: confirmBusinessInfoDone ? 'completed' : 'not-started'
      },
      {
        id: 'packaging-list',
        name: 'Packaging list',
        href: v4TaskHrefForStatus(
          packagingListStatus,
          v4PackagingListStartHref(),
          v4NextPackagingListHref(req)
        ),
        status: packagingListStatus
      },
      {
        id: 'packaging-type',
        name: 'Packaging type',
        href: packagingListDone
          ? v4TaskHrefForStatus(
            packagingTypeStatus,
            v4PackagingTypeHref(req),
            v4NextPackagingTypeHref(req)
          )
          : null,
        status: packagingTypeStatus
      },
      {
        id: 'material-and-weight',
        name: 'Packaging material and weight',
        href: packagingTypeDone
          ? v4TaskHrefForStatus(
            materialWeightStatus,
            v4Href('materials'),
            v4Href('materials')
          )
          : null,
        status: materialWeightStatus
      },
      {
        id: 'supply-and-use',
        name: 'How you supply and use your packaging',
        href: materialWeightDone
          ? v4TaskHrefForStatus(
            supplyUseStatus,
            v4SupplyUseStartHref(req),
            v4NextSupplyUseHref(req)
          )
          : null,
        status: supplyUseStatus
      },
      {
        id: 'recyclability',
        name: 'Packaging recycling assessment',
        href: (materialWeightDone && supplyUseDone && assessmentRequired)
          ? v4TaskHrefForStatus(
            recyclabilityStatus,
            v4RecyclabilityStartHref(req),
            v4NextRecyclabilityHref(req)
          )
          : null,
        status: recyclabilityStatus
      }
    ].filter(function (task) {
      return !(isSmallProducer && task.id === 'recyclability')
    })
  }

  function v4TaskListDoneCount (tasks) {
    return tasks.filter(function (task) {
      return task.status === 'completed' || task.status === 'not-required'
    }).length
  }

  router.get(v4Route('task-list'), function (req, res) {
    var tasks = v4SectionTasks(req)
    var doneCount = v4TaskListDoneCount(tasks)
    res.render(v4View('task-list'), {
      tasks: tasks,
      doneCount: doneCount
    })
  })

  router.get(v4Route('packaging-test-data-H2.csv'), function (req, res) {
    var csvPath = path.join(__dirname, '..', 'data', 'packaging-test-data-H2.csv')
    res.type('text/csv')
    res.sendFile(csvPath)
  })

  router.get(v4Route('packaging-list-northgate_6'), function (req, res) {
    var htmlPath = path.join(__dirname, '..', 'views', '3r', 'pom', 'report-creator', tag, 'packaging-list-northgate_6.html')
    res.type('html')
    res.sendFile(htmlPath)
  })

  router.get(v4Route('packaging-list-northgate_5'), function (req, res) {
    var htmlPath = path.join(__dirname, '..', 'views', '3r', 'pom', 'report-creator', tag, 'packaging-list-northgate_5.html')
    res.type('html')
    res.sendFile(htmlPath)
  })

  router.get(v4Route('task-list-start'), function (req, res) {
    var idx = parseInt(req.query.item, 10)
    return v4StartItemReporting(req, res, idx)
  })

  v4Post('task-list-answer', function (req, res) {
    var tasks = v4SectionTasks(req)
    var supplyTask = tasks.find(function (task) { return task.id === 'supply-and-use' })
    if (supplyTask && supplyTask.status === 'completed') {
      if (v4AssessmentRequired(req) && !v4RecyclabilityDone(req)) {
        return res.redirect(v4RecyclabilityHref(req) || v4Href('task-list'))
      }
    }
    var next = tasks.find(function (task) {
      return task.status !== 'completed' && task.status !== 'not-required' && task.href
    })
    if (!next) return res.redirect(v4Href('confirmation'))
    return res.redirect(next.href)
  })

  router.get(v4Route('packaging-weight'), function (req, res) {
    var ctx = v4WeightContext(req)
    if (!ctx) {
      return res.redirect(v4Href('task-list'))
    }
    var target = ctx.target

    if (target.weightPerUnit && !req.session.data['weight-per-unit']) {
      req.session.data['weight-per-unit'] = v4ReadNumericField(target.weightPerUnit)
    }
    if (target.weightMode) {
      req.session.data['weight-mode'] = target.weightMode
    } else if (!req.session.data['weight-mode']) {
      req.session.data['weight-mode'] = 'total'
    }
    if (target.weight && target.weightMode !== 'unit' && !req.session.data['weight-total']) {
      req.session.data['weight-total'] = v4ReadNumericField(target.weight)
    }
    if (target.weightUnit) {
      req.session.data['weight-unit'] = target.weightUnit
    } else if (!req.session.data['weight-unit']) {
      req.session.data['weight-unit'] = 'g'
    }

    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    res.render(v4View('packaging-weight'), {
      item: ctx.item,
      itemName: ctx.displayName,
      packagingName: ctx.item.name,
      progressCurrent: ctx.idx + 1,
      progressTotal: ctx.items.length,
      componentCurrent: ctx.componentCurrent,
      componentTotal: ctx.componentTotal,
      reportingPeriod: req.session.data['v4-reporting-period'],
      weightUnit: target.weightUnit || req.session.data['weight-unit'] || 'g'
    })
  })

  v4Post('packaging-weight-answer', function (req, res) {
    var ctx = v4WeightContext(req)
    if (!ctx) {
      return res.redirect(v4Href('task-list'))
    }
    var item = ctx.item
    var target = ctx.target
    var body = req.body || {}

    // Prefer freshly submitted fields so conditional radio values are not lost
    ;['weight-mode', 'weight-total', 'weight-per-unit', 'weight-units-count', 'weight-unit'].forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined && body[key] !== null) {
        req.session.data[key] = body[key]
      }
    })

    var weightModeRaw = req.session.data['weight-mode']
    if (weightModeRaw !== 'unit' && weightModeRaw !== 'total') {
      weightModeRaw = req.session.data['weight-per-unit'] ? 'unit' : 'total'
    }
    var weightMode = weightModeRaw === 'unit' ? 'unit' : 'total'
    req.session.data['weight-mode'] = weightMode
    var weightUnit = String(req.session.data['weight-unit'] || 'g')
    if (weightUnit !== 'g') weightUnit = 'kg'
    req.session.data['weight-unit'] = weightUnit

    var weight = v4ReadWeight(req.session.data)

    // Do not save a blank weight and re-show the page (avoids a progress loop)
    if (!v4HasWeightValue(weight.weight) && weightMode === 'total') {
      return res.redirect(v4Href('packaging-weight'))
    }
    if (weightMode === 'unit' && !v4HasWeightValue(weight.weightPerUnit)) {
      return res.redirect(v4Href('packaging-weight'))
    }

    if (weightMode === 'unit') {
      var existingCount = target.weightUnits
      target.weightPerUnit = weight.weightPerUnit
      target.weightMode = 'unit'
      target.weightUnit = weightUnit
      if (v4HasWeightValue(existingCount)) {
        target.weightUnits = existingCount
        target.weight = v4ComputeUnitTotalKg(weight.weightPerUnit, weightUnit, existingCount)
      } else {
        target.weight = ''
        delete target.weightUnits
      }
      req.session.data['v4-items'] = ctx.items
      delete req.session.data['weight-units-count']
      return res.redirect(v4Href('packaging-number'))
    }

    target.weight = weight.weight
    target.weightMode = 'total'
    delete target.weightPerUnit
    delete target.weightUnits
    delete target.weightUnit

    req.session.data['v4-items'] = ctx.items
    return v4ContinueAfterPackagingWeight(req, res)
  })

  router.get(v4Route('packaging-number'), function (req, res) {
    var ctx = v4WeightContext(req)
    if (!ctx) {
      return res.redirect(v4Href('task-list'))
    }
    if (ctx.target.weightMode !== 'unit') {
      return v4ContinueAfterPackagingWeight(req, res)
    }
    if (!v4HasWeightValue(ctx.target.weightPerUnit)) {
      return res.redirect(v4Href('packaging-weight'))
    }

    if (ctx.target.weightUnits && !req.session.data['weight-units-count']) {
      req.session.data['weight-units-count'] = v4ReadNumericField(ctx.target.weightUnits)
    }

    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    res.render(v4View('packaging-number'), {
      item: ctx.item,
      itemName: ctx.displayName,
      progressCurrent: ctx.idx + 1,
      progressTotal: ctx.items.length,
      componentCurrent: ctx.componentCurrent,
      componentTotal: ctx.componentTotal,
      reportingPeriod: req.session.data['v4-reporting-period']
    })
  })

  v4Post('packaging-number-answer', function (req, res) {
    var ctx = v4WeightContext(req)
    if (!ctx) {
      return res.redirect(v4Href('task-list'))
    }
    if (ctx.target.weightMode !== 'unit') {
      return v4ContinueAfterPackagingWeight(req, res)
    }

    var count = v4ReadNumericField(
      (req.body && req.body['weight-units-count']) || req.session.data['weight-units-count']
    )
    if (!v4HasWeightValue(count)) {
      return res.redirect(v4Href('packaging-number'))
    }

    var weightUnit = ctx.target.weightUnit === 'kg' ? 'kg' : 'g'
    ctx.target.weightUnits = count
    ctx.target.weight = v4ComputeUnitTotalKg(ctx.target.weightPerUnit, weightUnit, count)
    req.session.data['v4-items'] = ctx.items
    delete req.session.data['weight-units-count']
    return v4ContinueAfterPackagingWeight(req, res)
  })

  router.get(v4Route('drinks-units'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var item = items[idx]
    if (!item.isDrinksContainer) {
      return v4ContinueAfterItemWeight(req, res)
    }
    if (!v4ItemHasMaterials(item) || !v4ItemHasWeight(item)) {
      return v4StartWeightForItem(req, res, idx)
    }
    if (!v4ItemHasItemCount(item)) {
      return v4StartNumberForItem(req, res, idx)
    }

    var existingUnits = item.drinksUnits || ''
    if (!existingUnits && item.weightMode !== 'unit') {
      existingUnits = item.weightUnits || ''
    }
    if (existingUnits && !req.session.data['drinks-units']) {
      req.session.data['drinks-units'] = v4ReadNumericField(existingUnits)
    }

    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    res.render(v4View('drinks-units'), {
      item: item,
      itemName: item.name,
      progressCurrent: idx + 1,
      progressTotal: items.length,
      reportingPeriod: req.session.data['v4-reporting-period']
    })
  })

  v4Post('drinks-units-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var item = items[idx]
    var units = v4ReadNumericField(
      (req.body && req.body['drinks-units']) || req.session.data['drinks-units']
    )
    if (!v4HasWeightValue(units)) {
      return res.redirect(v4Href('drinks-units'))
    }
    item.drinksUnits = units
    if (!v4ItemHasComponents(item) && item.weightMode !== 'unit') {
      item.weightUnits = units
    }
    req.session.data['v4-items'] = items
    delete req.session.data['drinks-units']
    return v4ContinueAfterItemWeight(req, res)
  })

  router.get(v4Route('component-weight'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var comps = items[idx].components || []
    if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
      return res.redirect(v4Href('packaging-weight'))
    }
    res.render(v4View('component-weight'), {
      itemName: items[idx].name,
      componentName: comps[cIdx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length,
      componentCurrent: cIdx + 1,
      componentTotal: comps.length
    })
  })

  v4Post('component-weight-answer', function (req, res) {
    return v4HandleComponentWeightAnswer(req, res, 'component-weight')
  })

  router.get(v4Route('component-weight-v2'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var comps = items[idx].components || []
    if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
      return res.redirect(v4Href('packaging-weight'))
    }
    req.session.data['weight-mode'] = 'unit'
    req.session.data['weight-unit'] = comps[cIdx].weightUnit || 'g'
    if (comps[cIdx].weightPerUnit && !req.session.data['weight-per-unit']) {
      req.session.data['weight-per-unit'] = v4ReadNumericField(comps[cIdx].weightPerUnit)
    }
    if (comps[cIdx].weightUnits && !req.session.data['weight-units-count']) {
      req.session.data['weight-units-count'] = v4ReadNumericField(comps[cIdx].weightUnits)
    }
    res.render(v4View('component-weight-v2'), {
      itemName: items[idx].name,
      componentName: comps[cIdx].name,
      progressCurrent: idx + 1,
      progressTotal: items.length,
      componentCurrent: cIdx + 1,
      componentTotal: comps.length,
      weightUnit: comps[cIdx].weightUnit || 'g'
    })
  })

  v4Post('component-weight-v2-answer', function (req, res) {
    req.session.data['weight-mode'] = 'unit'
    return v4HandleComponentWeightAnswer(req, res, 'component-weight-v2')
  })

  router.get(v4Route('check-answers'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (isNaN(idx) || idx < 0 || idx >= items.length) {
      return res.redirect(v4Href('task-list'))
    }
    var totalPackagingWeight = v4TotalPackagingWeight(items)
    res.render(v4View('check-answers'), {
      currentItem: items[idx],
      progressCurrent: idx + 1,
      progressTotal: items.length,
      totalPackagingWeight: totalPackagingWeight,
      exceedsSmallProducerThreshold: totalPackagingWeight > 50000
    })
  })

  router.get(v4Route('check-answers-remove'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (!isNaN(idx) && idx >= 0 && idx < items.length) {
      items.splice(idx, 1)
      req.session.data['v4-items'] = items
    }
    delete req.session.data['v4-current-item-index']
    return res.redirect(v4Href('task-list'))
  })

  router.get(v4Route('check-answers-remove-component'), function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    var compIndex = parseInt(req.query.comp, 10)
    if (!isNaN(idx) && idx >= 0 && idx < items.length) {
      var comps = items[idx].components || []
      if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
        comps.splice(compIndex, 1)
        items[idx].components = comps
        if (!comps.length) items[idx].hasComponents = false
        req.session.data['v4-items'] = items
      }
    }
    return res.redirect(v4Href('check-answers'))
  })

  v4Post('check-answers-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var idx = parseInt(req.session.data['v4-current-item-index'], 10)
    if (!isNaN(idx) && idx >= 0 && idx < items.length) {
      items[idx].done = true
      req.session.data['v4-items'] = items
    }
    return res.redirect(v4Href('task-list'))
  })

  function v4TotalPackagingWeight (items) {
    return items.reduce(function (sum, item) {
      if (item.hasComponents && item.components && item.components.length) {
        return sum + item.components.reduce(function (compSum, component) {
          return compSum + (parseFloat(component.weight) || 0)
        }, 0)
      }
      return sum + (parseFloat(item.weight) || 0)
    }, 0)
  }

  v4Get('confirmation')

  router.get(v4Route('download-packaging-report'), function (req, res) {
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var crumbText = v4ReportCrumbText(
      req.session.data['v4-reporting-period'],
      settings.producerSize
    )
    var filename = v4CrumbTextToKebabCaseFilename(crumbText)
    var csv = v4BuildPackagingReportCsv(req)
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', 'attachment; filename="' + filename + '"')
    res.send(csv)
  })

  v4Post('confirmation-answer', function (req, res) {
    if (req.session.data['confirmation-next'] === 'review-estimated-obligations') {
      req.session.data['v4-packaging-report-status'] = 'in-progress'
      return res.redirect('/3r/pom/file-upload/v2/estimated-obligations')
    }
    if (req.session.data['confirmation-next'] === 'submit-to-regulator') {
      delete req.session.data['v4-packaging-report-status']
      return res.redirect(v4Href('check-your-answers'))
    }
    req.session.data['v4-packaging-report-status'] = 'in-progress'
    delete req.session.data['packaging-data-submitted']
    return res.redirect('/3r/dashboard-producer-3')
  })

  router.get(v4Route('check-your-answers'), function (req, res) {
    v4ApplyPackagingTypes(req)
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var items = v4EnsureItems(req)
    var data = req.session.data || {}
    var assessmentDone = data['v4-recyclability-done'] === true

    var cyaItems = items.map(function (item) {
      var subtype = v4MaterialSubtypeLabel(item.material)
      // Prefer total number entered on drinks-units page for drink containers
      var unitsValue = null
      if (item.isDrinksContainer) {
        unitsValue = item.drinksUnits || item.weightUnits || 'Not determined'
      } else if (!v4ItemHasComponents(item) && item.weightUnits) {
        unitsValue = item.weightUnits
      }

      var selfManagedDisplay = v4ItemSelfManagedDisplay(item, data)
      var ramDisplay = v4ItemRamDisplay(item, settings.producerSize, assessmentDone)

      return Object.assign({}, item, {
        selfManagedDisplay: selfManagedDisplay,
        ramDisplay: ramDisplay,
        materialSubtype: subtype,
        unitsDisplay: unitsValue,
        fromCountryLabel: selfManagedDisplay.applicable
          ? (v4NationLabel(item.fromCountry || data['self-managed-nation-collected']) || 'Not determined')
          : null,
        toCountryLabel: selfManagedDisplay.applicable
          ? (v4NationLabel(
            item.toCountry ||
            (data['self-managed-stayed-in-nation'] === 'yes'
              ? data['self-managed-nation-collected']
              : data['self-managed-nation-sent'])
          ) || 'Not determined')
          : null
      })
    })

    res.render(v4View('check-your-answers'), {
      items: cyaItems,
      organisationName: req.session.data['organisation-name'] || 'Direct Producer Ltd',
      reportingPeriod: req.session.data['v4-reporting-period'],
      producerSizeLabel: settings.producerSize === 'small' ? 'Small' : 'Large'
    })
  })

  v4Post('check-your-answers-answer', function (req, res) {
    req.session.data['v4-packaging-report-status'] = 'completed'
    req.session.data['packaging-data-submitted'] = true
    return res.redirect(v4Href('submission-success'))
  })

  router.get(v4Route('submission-success'), function (req, res) {
    var settings = v4EnsureSettings(req)
    v4EnsureReportingPeriod(req.session.data, settings.producerSize)
    var submissionPeriod = v4SubmissionPeriodDisplay(
      req.session.data['v4-reporting-period'],
      settings.producerSize
    )
    res.render(v4View('submission-success'), submissionPeriod)
  })

  var v4RecyclingAssessmentView = reportCreatorV4View + '/recycling-assessment'

  router.get(v4Route('self-managed-collection-source'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/self-managed-collection-source', { preview: true })
    }
    if (!v4HasSelfManagedItems(req)) {
      return res.redirect(v4Href('task-list'))
    }
    res.render(v4RecyclingAssessmentView + '/self-managed-collection-source')
  })

  v4Post('self-managed-collection-source-answer', function (req, res) {
    if (!v4HasSelfManagedItems(req)) {
      return res.redirect(v4Href('task-list'))
    }
    return res.redirect(v4Href('self-managed-nation-collected'))
  })

  router.get(v4Route('self-managed-nation-collected'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/self-managed-nation-collected', { preview: true })
    }
    if (!v4HasSelfManagedItems(req)) {
      return res.redirect(v4Href('task-list'))
    }
    res.render(v4RecyclingAssessmentView + '/self-managed-nation-collected')
  })

  v4Post('self-managed-nation-collected-answer', function (req, res) {
    return res.redirect(v4Href('self-managed-stayed-in-nation'))
  })

  router.get(v4Route('self-managed-stayed-in-nation'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/self-managed-stayed-in-nation', { preview: true })
    }
    if (!v4HasSelfManagedItems(req)) {
      return res.redirect(v4Href('task-list'))
    }
    res.render(v4RecyclingAssessmentView + '/self-managed-stayed-in-nation')
  })

  v4Post('self-managed-stayed-in-nation-answer', function (req, res) {
    if (req.session.data['self-managed-stayed-in-nation'] === 'yes') {
      delete req.session.data['self-managed-nation-sent']
      return v4ContinueAfterSelfManaged(req, res)
    }
    return res.redirect(v4Href('self-managed-nation-sent'))
  })

  router.get(v4Route('self-managed-nation-sent'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/self-managed-nation-sent', { preview: true })
    }
    if (!v4HasSelfManagedItems(req)) {
      return res.redirect(v4Href('task-list'))
    }
    if (req.session.data['self-managed-stayed-in-nation'] === 'yes') {
      return v4ContinueAfterSelfManaged(req, res)
    }
    res.render(v4RecyclingAssessmentView + '/self-managed-nation-sent')
  })

  v4Post('self-managed-nation-sent-answer', function (req, res) {
    return v4ContinueAfterSelfManaged(req, res)
  })

  router.get(v4Route('medical-products'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      if (v5SkipToWhich()) {
        return res.redirect(v4Href('which-items-medical?preview=1'))
      }
      return res.render(v4RecyclingAssessmentView + '/medical-products', { preview: true })
    }
    if (v4HasSelfManagedItems(req) && !v4SelfManagedDone(req)) {
      return res.redirect(v4Href('self-managed-collection-source'))
    }
    if (!v4RecyclabilityRequired(req)) {
      return res.redirect(v4Href('task-list'))
    }
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-items-medical'))
    }
    res.render(v4RecyclingAssessmentView + '/medical-products')
  })

  function v4ContinueAfterMedical (req, res) {
    return v4StartRemainingRam(req, res)
  }

  v4Post('medical-products-answer', function (req, res) {
    if (req.session.data['medical-products'] === 'yes') {
      req.session.data['is-medical'] = true
      var items = v4EnsureItems(req)
      var selectable = items.filter(function (item) { return !v4ItemIsSelfManaged(item) })
      if (selectable.length === 1) {
        selectable[0].isMedical = true
        req.session.data['v4-items'] = items
        return res.redirect(v4Href('medical-required-red'))
      }
      return res.redirect(v4Href('which-items-medical'))
    }
    req.session.data['is-medical'] = false
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      if (v4ItemIsSelfManaged(item)) return
      item.isMedical = false
      item.medicalRequiredRed = false
    })
    req.session.data['v4-items'] = items
    return v4ContinueAfterMedical(req, res)
  })

  router.get(v4Route('which-items-medical'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/which-items-medical', {
        preview: true,
        selectableItems: [
          { item: { name: 'Example item A' }, index: 0 },
          { item: { name: 'Example item B' }, index: 1 }
        ],
        allSelected: false,
        noneSelected: false
      })
    }
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    var selectableItems = items
      .map(function (item, index) { return { item: item, index: index } })
      .filter(function (entry) { return !v4ItemIsSelfManaged(entry.item) })
    if (!selectableItems.length) {
      return v4ContinueAfterMedical(req, res)
    }
    if (!v5SkipToWhich() && selectableItems.length === 1) {
      selectableItems[0].item.isMedical = true
      req.session.data['v4-items'] = items
      req.session.data['is-medical'] = true
      return res.redirect(v4Href('medical-required-red'))
    }
    var allSelected = selectableItems.length > 0 && selectableItems.every(function (entry) {
      return entry.item.isMedical
    })
    res.render(v4RecyclingAssessmentView + '/which-items-medical', {
      items: selectableItems.map(function (entry) { return entry.item }),
      selectableItems: selectableItems,
      allSelected: allSelected,
      noneSelected: req.session.data['medical-products'] === 'no'
    })
  })

  v4Post('which-items-medical-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var sel = v5WhichSelection(req.body['medical-items'])
    items.forEach(function (item, i) {
      if (v4ItemIsSelfManaged(item)) {
        item.isMedical = false
        return
      }
      item.isMedical = v5ItemChosen(sel, i)
    })
    req.session.data['v4-items'] = items
    var anyMedical = items.some(function (item) { return item.isMedical })
    req.session.data['is-medical'] = anyMedical
    req.session.data['medical-products'] = anyMedical ? 'yes' : 'no'
    if (!anyMedical) {
      items.forEach(function (item) {
        if (v4ItemIsSelfManaged(item)) return
        item.medicalRequiredRed = false
      })
      req.session.data['v4-items'] = items
      req.session.data['medical-required-red'] = 'no'
      return v4ContinueAfterMedical(req, res)
    }
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-items-medical-required-red'))
    }
    return res.redirect(v4Href('medical-required-red'))
  })

  router.get(v4Route('medical-required-red'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      if (v5SkipToWhich()) {
        return res.redirect(v4Href('which-items-medical-required-red?preview=1'))
      }
      return res.render(v4RecyclingAssessmentView + '/medical-required-red', { preview: true })
    }
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-items-medical-required-red'))
    }
    res.render(v4RecyclingAssessmentView + '/medical-required-red')
  })

  v4Post('medical-required-red-answer', function (req, res) {
    if (req.session.data['medical-required-red'] === 'yes') {
      req.session.data['recyclability-result'] = 'amber-medical'
      var selectable = v4MedicalRequiredRedSelectable(req)
      if (selectable.length === 1) {
        v4ApplyMedicalRequiredRedToSingleItem(req, selectable[0])
        return v4StartRemainingRam(req, res)
      }
      if (!selectable.length) {
        return v4StartRemainingRam(req, res)
      }
      return res.redirect(v4Href('which-items-medical-required-red'))
    }
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      if (v4ItemIsSelfManaged(item)) return
      item.medicalRequiredRed = false
    })
    req.session.data['v4-items'] = items
    return v4StartRemainingRam(req, res)
  })

  router.get(v4Route('which-items-medical-required-red'), function (req, res) {
    if (req.query.preview === '1' || req.query.preview === 'true') {
      return res.render(v4RecyclingAssessmentView + '/which-items-medical-required-red', {
        preview: true,
        selectableItems: [
          { item: { name: 'Example item A' }, index: 0 },
          { item: { name: 'Example item B' }, index: 1 }
        ],
        allSelected: false,
        noneSelected: false
      })
    }
    var selectableItems = v4MedicalRequiredRedSelectable(req)
    if (!selectableItems.length) {
      return v4StartRemainingRam(req, res)
    }
    if (!v5SkipToWhich() && selectableItems.length === 1) {
      v4ApplyMedicalRequiredRedToSingleItem(req, selectableItems[0])
      return v4StartRemainingRam(req, res)
    }
    var allSelected = selectableItems.every(function (entry) {
      return entry.item.medicalRequiredRed
    })
    res.render(v4RecyclingAssessmentView + '/which-items-medical-required-red', {
      selectableItems: selectableItems,
      allSelected: allSelected,
      noneSelected: req.session.data['medical-required-red'] === 'no'
    })
  })

  v4Post('which-items-medical-required-red-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var sel = v5WhichSelection(req.body['medical-required-red-items'])
    var medicalOnly = items.some(function (item) {
      return !v4ItemIsSelfManaged(item) && item.isMedical
    })
    items.forEach(function (item, i) {
      if (v4ItemIsSelfManaged(item)) {
        item.medicalRequiredRed = false
        return
      }
      if (sel.none) {
        item.medicalRequiredRed = false
      } else if (sel.all) {
        item.medicalRequiredRed = medicalOnly ? !!item.isMedical : true
      } else {
        item.medicalRequiredRed = sel.selected.indexOf(i) !== -1
      }
    })
    req.session.data['v4-items'] = items
    req.session.data['medical-required-red'] = items.some(function (item) {
      return !!item.medicalRequiredRed
    }) ? 'yes' : 'no'
    return v4StartRemainingRam(req, res)
  })

  v4RamAssessmentSteps.forEach(function (step) {
    router.get(v4Route(step.slug), function (req, res) {
      if (req.query.preview === '1' || req.query.preview === 'true') {
        if (v5SkipToWhich()) {
          return res.redirect(v4Href(step.whichSlug + '?preview=1'))
        }
        return res.render(v4RecyclingAssessmentView + '/' + step.slug, { preview: true })
      }
      if (v5SkipToWhich()) {
        return res.redirect(v4Href(step.whichSlug))
      }
      if (!v4RecyclabilityRequired(req)) {
        return res.redirect(v4Href('task-list'))
      }
      var packagingUnits = v4RamPackagingUnitsForStep(req, step)
      if (!packagingUnits.length) {
        var nextHref = v4RamNextHref(step)
        if (nextHref) return res.redirect(nextHref)
        return v4ContinueRamAssessment(req, res)
      }
      res.render(v4RecyclingAssessmentView + '/' + step.slug)
    })

    v4Post(step.slug + '-answer', function (req, res) {
      return v4ContinueAfterRamYesNo(req, res, step)
    })

    router.get(v4Route(step.whichSlug), function (req, res) {
      if (req.query.preview === '1' || req.query.preview === 'true') {
        var previewUnits = step.listComponents
          ? [
              { value: 'c-0-0', label: 'Wine bottle: Glass bottle', kind: 'component', checked: false },
              { value: 'c-0-1', label: 'Wine bottle: Cork', kind: 'component', checked: false },
              { value: 'i-1', label: 'Card sleeve', kind: 'item', checked: false }
            ]
          : [
              { value: '0', label: 'Example item A', kind: 'item', checked: false },
              { value: '1', label: 'Example item B', kind: 'item', checked: false }
            ]
        return res.render(v4RecyclingAssessmentView + '/' + step.whichSlug, {
          preview: true,
          packagingUnits: previewUnits,
          selectableItems: previewUnits.map(function (unit, index) {
            return { item: { name: unit.label }, index: index }
          }),
          allSelected: false,
          noneSelected: false,
          showAllOption: step.itemFlag === 'cannotBeRecycled'
        })
      }
      var packagingUnits = v4RamPackagingUnitsForStep(req, step)
      if (!packagingUnits.length) {
        var nextHref = v4RamNextHref(step)
        if (nextHref) return res.redirect(nextHref)
        return v4ContinueRamAssessment(req, res)
      }
      if (!v5SkipToWhich() && packagingUnits.length === 1) {
        var items = v4EnsureItems(req)
        v4ApplyRamSingleUnit(items, step, packagingUnits[0])
        req.session.data['v4-items'] = items
        if (step.allSkipsRemaining) {
          return v4ContinueRamAssessment(req, res)
        }
        var nextAfterSingle = v4RamNextHref(step)
        if (nextAfterSingle) return res.redirect(nextAfterSingle)
        return v4ContinueRamAssessment(req, res)
      }
      var allSelected = packagingUnits.every(function (unit) { return !!unit.checked })
      res.render(v4RecyclingAssessmentView + '/' + step.whichSlug, {
        packagingUnits: packagingUnits,
        selectableItems: packagingUnits.map(function (unit, index) {
          return { item: { name: unit.label }, index: index }
        }),
        allSelected: allSelected,
        noneSelected: req.session.data[step.sessionKey] === 'no',
        showAllOption: v4RamShowAllOption(req, step)
      })
    })

    v4Post(step.whichSlug + '-answer', function (req, res) {
      return v4ContinueAfterRamWhich(req, res, step, req.body[step.fieldName])
    })
  })

  router.get(v4Route('reusable'), function (req, res) {
    if (v5SkipToWhich()) {
      return res.redirect(v4Href('which-items-reusable'))
    }
    res.render(v4View('reusable'))
  })

  v4Post('reusable-answer', function (req, res) {
    if (req.session.data['reusable'] === 'yes') {
      var items = v4EnsureItems(req)
      if (v4ApplySingleItemAndSave(req, items, function (item) {
        item.isReusable = true
      })) {
        return v4ContinueAfterReusable(req, res)
      }
      return res.redirect(v4Href('which-items-reusable'))
    }
    var items = v4EnsureItems(req)
    items.forEach(function (item) {
      item.isReusable = false
    })
    req.session.data['v4-items'] = items
    return v4ContinueAfterReusable(req, res)
  })

  router.get(v4Route('which-items-reusable'), function (req, res) {
    var items = v4EnsureItems(req)
    if (!items.length) return res.redirect(v4Href('list-items'))
    if (v4ApplySingleItemAndSave(req, items, function (item) {
      item.isReusable = true
    })) {
      req.session.data['reusable'] = 'yes'
      return v4ContinueAfterReusable(req, res)
    }
    var allSelected = items.length > 0 && items.every(function (item) { return item.isReusable })
    res.render(v4View('which-items-reusable'), {
      items: items,
      allSelected: allSelected,
      noneSelected: req.session.data['reusable'] === 'no'
    })
  })

  v4Post('which-items-reusable-answer', function (req, res) {
    var items = v4EnsureItems(req)
    var sel = v5WhichSelection(req.body['reusable-items'])
    items.forEach(function (item, i) {
      item.isReusable = v5ItemChosen(sel, i)
    })
    req.session.data['v4-items'] = items
    req.session.data['reusable'] = items.some(function (item) {
      return !!item.isReusable
    }) ? 'yes' : 'no'
    return v4ContinueAfterReusable(req, res)
  })


}
