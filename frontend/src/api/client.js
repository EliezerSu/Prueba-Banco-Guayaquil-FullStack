import { logError } from '../utils/logger.js'

const API_URL = 'http://localhost:5254'

export async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
  } catch (error) {
    logError(`Error de conexión en ${path}`, error)
    throw new Error('No se pudo conectar con el servidor')
  }

  // Token vencido o inválido: volver al login
  if (response.status === 401 && path !== '/api/auth/login') {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = body?.message
      ?? (response.status === 400 ? 'Revisa los datos ingresados' : 'Ocurrió un error')
    logError(`Error ${response.status} en ${path}`, message)
    throw new Error(message)
  }

  return response.status === 204 ? null : response.json()
}