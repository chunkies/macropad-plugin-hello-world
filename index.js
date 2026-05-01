'use strict'

/**
 * Hello World — minimal MacroPad plugin example.
 *
 * Shows a desktop notification and opens a URL.
 * A good starting point for building your own plugin.
 */
module.exports = (sdk) => {
  sdk.log.info(`hello-world loaded (pluginId=${sdk.pluginId})`)

  // Send a desktop notification
  sdk.onAction('hello-world.notify', async (params) => {
    const msg = params?.message || 'MacroPad says hello!'
    sdk.notify('Hello World', msg)
    sdk.log.info('notified:', msg)
  })

  // Open a URL in the default browser
  sdk.onAction('hello-world.openUrl', async (params) => {
    const url = params?.url || 'https://github.com/chunkies/macropad'
    // Validate it's a real URL before shelling out
    try { new URL(url) } catch {
      sdk.log.error('openUrl: invalid URL:', url)
      sdk.notify('Hello World', `Invalid URL: ${url}`)
      return
    }
    const cmd = process.platform === 'darwin' ? `open ${JSON.stringify(url)}`
              : process.platform === 'win32'  ? `start "" ${JSON.stringify(url)}`
              : `xdg-open ${JSON.stringify(url)}`
    await sdk.shell.execAsync(cmd)
    sdk.log.info('opened:', url)
  })
}
