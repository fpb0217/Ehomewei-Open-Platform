import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtempSync, rmSync, cpSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import sirv from 'sirv'

// Immutable tree, independent of the working directory and movable tags.
const tree = '26395b7e31e97f8f48d709effbf68adbfc35a431'
export function baseline() {
  const dir = mkdtempSync(join(tmpdir(), 'platform-original-'))
  process.on('exit', () => rmSync(dir, { recursive: true, force: true }))
  let hasTree = true
  try {
    execFileSync('git', ['cat-file', '-e', tree], { stdio: 'ignore' })
  } catch {
    hasTree = false
  }
  if (hasTree) {
    const archive = execFileSync('git', ['archive', '--format=tar', tree], { maxBuffer: 50e6 })
    execFileSync('tar', ['-xf', '-', '-C', dir], { input: archive })
  } else {
    // Source-only exports can reuse the exact original public assets.
    execFileSync('tar', ['-xzf', 'tests/visual/original-source.tar.gz', '-C', dir])
    cpSync('public/assets', join(dir, 'assets'), { recursive: true })
  }
  for (const line of readFileSync('tests/visual/original.sha256', 'utf8').trim().split(/\r?\n/)) {
    const file = line.slice(66)
    if (
      createHash('sha256')
        .update(readFileSync(join(dir, file)))
        .digest('hex') !== line.slice(0, 64)
    )
      throw new Error('原版文件校验失败，请使用包含原版 Git 历史的检出目录 ' + file)
  }
  return dir
}

export function serve(directory, port) {
  const server = createServer(sirv(directory, { dev: true }))
  return new Promise((resolve, reject) => {
    server.on('error', reject)
    server.listen(port, '127.0.0.1', () => resolve(server))
  })
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await serve(baseline(), 4176)
  console.log('http://127.0.0.1:4176/')
}
