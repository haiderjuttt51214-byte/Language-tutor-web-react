import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  return (
    <>
      <section className="page-hero">
        <h1>Welcome Back</h1>
        <p>Log in to continue your language learning journey.</p>
      </section>

      <div className="form-wrap">
        <form onSubmit={(e) => { e.preventDefault(); navigate('/dashboard') }}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" />
          </div>
          <button type="submit">Login to Dashboard</button>
        </form>
      </div>
    </>
  )
}
