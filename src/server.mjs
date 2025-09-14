import http from 'http'
import {
  generateHome,
  generateAbout,
  generateContact,
  generateForm,
  handleSubmit,
  generateNotFound,
  methodNotAllowed,
} from './../api.mjs'
import { SERVER_CONFIG } from './config/index.mjs'

const server = http.createServer((req, res) => {

  const pathname = req.url ? req.url.split('?')[0] : '/'

  if (req.method === 'GET') {
    if (pathname === '/') return generateHome(req, res)
    if (pathname === '/about') return generateAbout(req, res)
    if (pathname === '/contact') return generateContact(req, res)
    if (pathname === '/form') return generateForm(req, res) 
    return generateNotFound(req, res)
  }

  if (req.method === 'POST') {
    if (pathname === '/submit') return handleSubmit(req, res)
    return generateNotFound(req, res)
  }

  return methodNotAllowed(req, res)
})

server.listen(SERVER_CONFIG.PORT, SERVER_CONFIG.HOST, () => {
  console.log(`Server running at http://${SERVER_CONFIG.HOST}:${SERVER_CONFIG.PORT}`)
})

export { server }
