/* eslint-disable */
/* tslint:disable */

/**
 * Mock Service Worker.
 * @see https://github.com/mswjs/msw
 * - Please do NOT modify this file.
 * - Please do NOT serve this file on production.
 */

const INTEGRITY_CHECKSUM = '02f4ad4a2ca266d8b5a3b3bb45e8c27'
const bypassHeaderName = 'msw-bypass'
const activeClientIds = new Set()

self.addEventListener('install', function () {
  return self.skipWaiting()
})

self.addEventListener('activate', function (event) {
  return event.waitUntil(self.clients.claim())
})

self.addEventListener('message', async function (event) {
  const clientId = event.source.id

  if (!clientId || !event.data) {
    return
  }

  const message = JSON.parse(event.data)

  switch (message.type) {
    case 'MOCK_ACTIVATE': {
      activeClientIds.add(clientId)
      sendToClient(clientId, {
        type: 'MOCKING_ENABLED',
        payload: true,
      })
      break
    }

    case 'MOCK_DEACTIVATE': {
      activeClientIds.delete(clientId)
      break
    }

    case 'INTEGRITY_CHECK_REQUEST': {
      sendToClient(clientId, {
        type: 'INTEGRITY_CHECK_RESPONSE',
        payload: INTEGRITY_CHECKSUM,
      })
      break
    }
  }
})

self.addEventListener('fetch', function (event) {
  const { clientId, request } = event
  const url = new URL(request.url)
  const isApiRequest = url.pathname.startsWith('/api/')
  
  const bypassed =
    request.headers.get(bypassHeaderName) === 'true'

  if (!activeClientIds.has(clientId) || bypassed || !isApiRequest) {
    return
  }

  // Mock this request using MSW
  return event.respondWith(
    handleRequest(event, clientId).catch((error) => {
      console.error('[MSW] Failed to mock a "%s" request: %s', request.method, request.url, error)
    })
  )
})

async function handleRequest(event, clientId) {
  const { request } = event
  const response = await self.registration.fetch(request.clone())
  return response
}

async function sendToClient(client, message) {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel()

    channel.port1.onmessage = function (event) {
      if (event.data && event.data.error) {
        return reject(event.data.error)
      }

      resolve(event.data)
    }

    client.postMessage(JSON.stringify(message), [channel.port2])
  })
}