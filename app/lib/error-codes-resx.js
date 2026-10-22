const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const DATA_DIR = path.join(__dirname, '..', 'data', 'error-codes')
const ORIGINAL_PATH = path.join(DATA_DIR, 'ErrorCodes.en.ORIGINAL.resx')
const REDRAFT_PATH = path.join(DATA_DIR, 'ErrorCodes.en.REDRAFT.resx')
const REPO_ROOT = path.join(__dirname, '..', '..')
const REDRAFT_RELATIVE = 'app/data/error-codes/ErrorCodes.en.REDRAFT.resx'

function stripComments (xml) {
  return xml.replace(/<!--[\s\S]*?-->/g, '')
}

function parseEntries (xml) {
  const withoutComments = stripComments(xml)
  const entries = []
  const re = /<data\s+name="([^"]+)"[^>]*>\s*<value>([\s\S]*?)<\/value>\s*<\/data>/g
  let match
  while ((match = re.exec(withoutComments)) !== null) {
    entries.push({
      name: match[1],
      value: match[2]
    })
  }
  return entries
}

function readFile (filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

function getOriginalEntries () {
  return parseEntries(readFile(ORIGINAL_PATH))
}

function getRedraftEntries () {
  return parseEntries(readFile(REDRAFT_PATH))
}

function getMergedEntries () {
  const originals = getOriginalEntries()
  const redrafts = getRedraftEntries()
  const redraftByName = new Map(redrafts.map(entry => [entry.name, entry.value]))

  return originals.map(entry => {
    const redraft = redraftByName.has(entry.name)
      ? redraftByName.get(entry.name)
      : entry.value
    return {
      name: entry.name,
      original: entry.value,
      redraft,
      edited: redraft !== entry.value
    }
  })
}

function escapeRegExp (value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function updateRedraftValue (name, newValue) {
  const xml = readFile(REDRAFT_PATH)
  const pattern = new RegExp(
    `(<data\\s+name="${escapeRegExp(name)}"[^>]*>\\s*<value>)([\\s\\S]*?)(</value>)`
  )
  if (!pattern.test(xml)) {
    const error = new Error('Error code not found: ' + name)
    error.statusCode = 404
    throw error
  }
  const updated = xml.replace(pattern, (_, open, _old, close) => open + newValue + close)
  fs.writeFileSync(REDRAFT_PATH, updated, 'utf8')
  return getMergedEntries().find(entry => entry.name === name)
}

function isRedraftDirtyInGit () {
  try {
    const output = execFileSync(
      'git',
      ['status', '--porcelain', '--', REDRAFT_RELATIVE],
      {
        cwd: REPO_ROOT,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe']
      }
    )
    return output.trim().length > 0
  } catch (err) {
    return false
  }
}

module.exports = {
  ORIGINAL_PATH,
  REDRAFT_PATH,
  getMergedEntries,
  updateRedraftValue,
  isRedraftDirtyInGit
}
