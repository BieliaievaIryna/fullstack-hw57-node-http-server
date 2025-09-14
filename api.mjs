import querystring from 'querystring'
import { HTTP_STATUS, CONTENT_TYPE } from './src/config/http.mjs'
import { createHTMLTemplate, loadFormTemplate } from './data.mjs'

const setSecurityHeaders = (res, contentType = CONTENT_TYPE.HTML) => {
  res.setHeader('Content-Type', contentType)
  res.setHeader('X-Content-Type-Options', 'nosniff')
}

const renderPage = (res, status, title, html, contentType = CONTENT_TYPE.HTML) => {
  const body = createHTMLTemplate(title, html)
  res.statusCode = status
  setSecurityHeaders(res, contentType)
  res.setHeader('Content-Length', Buffer.byteLength(body))
  res.end(body)
}


const generateHome = (req, res) =>
  renderPage(res, HTTP_STATUS.OK, 'Home', `
    <h1>Home</h1>
    <p>Welcome to the Home Page</p>
  `)

const generateAbout = (req, res) =>
  renderPage(res, HTTP_STATUS.OK, 'About', `
    <h1>About</h1>
    <p>Learn more about us</p>
  `)

const generateContact = (req, res) =>
  renderPage(res, HTTP_STATUS.OK, 'Contact', `
    <h1>Contact</h1>
    <p>Get in touch</p>
  `)

const generateForm = (req, res) => {
  const formBuf = loadFormTemplate()
  if (!formBuf) {
    return renderPage(
      res,
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Error 500',
      '<h1>Error 500 - Server Error</h1><p>Form template not found</p>'
    )
  }
  const body = formBuf.toString()
  res.statusCode = HTTP_STATUS.OK
  setSecurityHeaders(res) // html content-type
  res.setHeader('Content-Length', Buffer.byteLength(body))
  return res.end(body)
}

const handleSubmit = (req, res) => {
  const reqContentType = (req.headers['content-type'] || '').toLowerCase()
  if (!reqContentType.includes('application/x-www-form-urlencoded')) {
    return renderPage(
      res,
      HTTP_STATUS.BAD_REQUEST,
      'Error',
      '<h1>Invalid content type</h1>'
    )
  }

  let body = ''
  req.on('data', (chunk) => (body += chunk))
  req.on('end', () => {
    try {
      const data = querystring.parse(body)
      if (!data.name || !data.email) {
        return renderPage(
          res,
          HTTP_STATUS.BAD_REQUEST,
          'Error',
          '<h1>Invalid form data</h1>'
        )
      }

      return renderPage(
        res,
        HTTP_STATUS.OK,
        'Form Submitted',
        `
          <h1>Form Submitted</h1>
          <p>Name: ${data.name}</p>
          <p>Email: ${data.email}</p>
        `
      )
    } catch (err) {
      return renderPage(
        res,
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        'Error 500',
        `
          <h1>Error 500 - Server Error</h1>
          <p>${err.message}</p>
        `
      )
    }
  })
}

const generateNotFound = (req, res) =>
  renderPage(res, HTTP_STATUS.NOT_FOUND, '404', '<h1>Page Not Found</h1>')

const methodNotAllowed = (req, res) =>
  renderPage(res, HTTP_STATUS.METHOD_NOT_ALLOWED, '405', '<h1>Method Not Allowed</h1>')

export {
  generateHome,
  generateAbout,
  generateContact,
  generateForm,
  handleSubmit,
  generateNotFound,
  methodNotAllowed,
}
