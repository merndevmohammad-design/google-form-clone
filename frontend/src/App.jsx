import { BrowserRouter as Router , Routes , Route,Navigate } from "react-router-dom";
import GoogleLogin   from './pages/google-login'



function App() {





  return (
 
<Router>
      <Routes>
       
        <Route path="/" element={<Navigate to="/signin" replace />} />

   
        <Route path="/signin" element={<GoogleLogin />} />
      </Routes>
    </Router>


  )
}

export default App
