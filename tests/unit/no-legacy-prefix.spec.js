const fs = require('fs')
const path = require('path')

const SRC = path.join(__dirname, '../../src')
const LEGACY_REQUEST = /['"`]\/(api|bsapi|qdsuaa|brace)\//

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

describe('源码不再引用旧网关前缀', () => {
  it('src 下没有 /api、/bsapi、/qdsuaa、/brace 形式的请求路径', () => {
    const hits = []
    for (const file of walk(SRC)) {
      if (!/\.(js|vue)$/.test(file)) continue
      fs.readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, index) => {
          if (LEGACY_REQUEST.test(line)) {
            hits.push(`${path.relative(SRC, file)}:${index + 1}  ${line.trim()}`)
          }
        })
    }
    expect(hits).toEqual([])
  })
})
