import { Link, Navigate, Outlet, useNavigate } from 'react-router'

export default function ProtectedLayout() {
  const navigate = useNavigate()

  // Sin token no se puede entrar
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" replace />
  } 

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <>
      <nav>
        <Link to="/products">Productos</Link>
        <button onClick={logout}>Cerrar sesión</button>
      </nav>
      <Outlet />
    </>
  )
}