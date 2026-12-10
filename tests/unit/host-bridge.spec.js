import { notifyHostLogout, isEmbeddedInHost } from '@/utils/hostBridge'

// 独立部署：window.self === window.top === window.parent（浏览器直接打开）
function standaloneWindow() {
  const posted = []
  const win = { postMessage: (...args) => posted.push(args) }
  win.self = win
  win.top = win
  win.parent = win
  return { win, posted }
}

// 被主站内嵌：window.top 指向主站窗口，window.parent 才是可通知的对象
function embeddedWindow() {
  const posted = []
  const parent = { postMessage: (...args) => posted.push(args) }
  const win = { parent, postMessage: (...args) => posted.push(['self', ...args]) }
  win.self = win
  win.top = { __hostWindow: true }
  return { win, posted }
}

describe('与主站宿主的登出通知', () => {
  it('独立部署时不发送 logout（旧实现会 postMessage 给自己，触发 main.js 监听器清空会话）', () => {
    const { win, posted } = standaloneWindow()

    expect(isEmbeddedInHost(win)).toBe(false)
    expect(notifyHostLogout(win)).toBe(false)
    expect(posted).toEqual([])
  })

  it('被主站内嵌时向父窗口发送 logout', () => {
    const { win, posted } = embeddedWindow()

    expect(isEmbeddedInHost(win)).toBe(true)
    expect(notifyHostLogout(win)).toBe(true)
    expect(posted).toEqual([['logout', '*']])
  })

  it('父窗口 postMessage 抛异常时不向上冒泡（跨域内嵌场景）', () => {
    const win = { parent: { postMessage: () => { throw new Error('cross-origin') } } }
    win.self = win
    win.top = { __hostWindow: true }

    expect(notifyHostLogout(win)).toBe(false)
  })

  it('默认使用当前 window，独立部署下调用不抛错也不发消息', () => {
    const spy = jest.spyOn(window, 'postMessage').mockImplementation(() => {})

    expect(notifyHostLogout()).toBe(false)
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })
})
