import { StrictMode, useState } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import Footer from "./components/footer/Footer.jsx"
import Header from "./components/header/Header.jsx"
import Sidebar from "./components/sidebar/Sidebar.jsx"
import { BrowserRouter } from "react-router-dom"

function AppWrapper() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="app-wrapper">
      <Sidebar isOpen={isSidebarOpen} onMenuClick={toggleSidebar} />
      <Header onMenuClick={toggleSidebar} />
      <main className="main-content">
        <App isSidebarOpen={isSidebarOpen} />
      </main>
      <Footer />
    </div>
  )
}

export default AppWrapper

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  </StrictMode>
)
