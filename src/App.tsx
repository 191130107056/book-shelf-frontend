import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layouts/Navbar';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
// Import other pages like BookDetail, etc.

function App() {
  return (
    // 1. Wrap the entire app so every component can access the Theme
    <ThemeProvider>

       {/* 2. Main Container */}
       <div className='min-h-screen'>
          {/* 3. The Navbar (Stays at the top) */}
          <Navbar/>
          {/* 4. Page Content (This will change later when we add routing) */}
          <main className='max-w-7xl mx-auto px-4 py-8'>
             <Dashboard />
          </main>

          {/* 5. The Toaster (Invisible until an error/success happens) */}
          <Toaster position='bottom-right'/>
       </div>
    </ThemeProvider>

  );
}

export default App;