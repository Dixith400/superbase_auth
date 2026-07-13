import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user, accessToken, signOut } = useAuth()
  
  const testProtected = async () => {
    console.log('Token being sent:', accessToken) 
    const res = await fetch('http://localhost:8000/protected', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    const data = await res.json()
    console.log(data)
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Logged in as: {user?.email}</p>
      <button onClick={testProtected}>Test Protected Route</button>
      <button onClick={signOut}>Logout</button>
    </div>
  )
}

export default Dashboard