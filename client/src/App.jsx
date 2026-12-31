import { Routes, Route } from 'react-router-dom'

import Header from './components/common/Header'
import Footer from './components/common/Footer'
import Home from './pages/Home'

const App = () => {
    return (
        <div className="flex min-h-screen flex-col">

            <Header />

            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="*" element={<Home />} />
                </Routes>
            </main>

            <Footer />

        </div>
    )
}

export default App