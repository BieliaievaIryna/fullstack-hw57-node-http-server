import fs from 'fs'
import path from 'path'
import { FILE_PATHS } from './src/config/index.mjs'

const __dirname = path.resolve()

const createHTMLTemplate = (title, htmlInjection) => `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
    </head>
    <body style="font-family: Arial, sans-serif;">
      <div style="width: min(100% - 40px, 992px); margin-inline: auto;">
        ${htmlInjection}
      </div>
    </body>
  </html>
`

const rootHtmlTemplate = createHTMLTemplate('Home', `
  <h1>Home</h1>
  <p>Welcome to the Home Page</p>
`)
const notFoundTemplate = createHTMLTemplate('404', `
  <h1>Page Not Found</h1>
`)

const loadFormTemplate = () => {
  try {
    return fs.readFileSync(path.join(__dirname, FILE_PATHS.FORM_TEMPLATE))
  } catch (error) {
    console.error('Error loading form template:', error)
  }
}

export {
  createHTMLTemplate,
  rootHtmlTemplate,
  notFoundTemplate,
  loadFormTemplate,
}
