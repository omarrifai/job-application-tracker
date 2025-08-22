import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/Jobcontext';
import Navbar from './components/Navbar'
import Dashboard from './Pages/Dashboard'
import AddJob from './Pages/Add-job'
import JobDetail from './Pages/Job-detail'

function App() {
  return (
    <div>
      <JobProvider>

        <Router>
          <div className="min-h-screen bg-gray-100 flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto p-4">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add" element={<AddJob />} />
                <Route path="/job/:id" element={<JobDetail />} />
              </Routes>
            </div>
          </div>
        </Router>
      </JobProvider>
    </div>
  );
}

export default App;
