import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Footer from './Footer'
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className={styles.shell}>
        <Sidebar />
        <main id="main" className={styles.main}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  )
}
