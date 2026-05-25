import './App.css'
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'


import AgentLayout from './pages/AgentLayout.jsx'
import Signup from './pages/Signup.jsx'
import Signin from './pages/Signin.jsx'

import Dashboard from './pages/DashBoard.jsx';
import MyProperties from './pages/MyProperty.jsx';
import BasicDetailsForm from './components/BasicDetailsForm.jsx';
import PropertyDetails from './components/PropertyDetailsForm.jsx';
import Configuration from './components/Configuration.jsx';
import UploadMedia from './components/UploadMedia.jsx';
import Document from './components/Document.jsx';
import Review from "./components/Review.jsx";


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signin />} />
        <Route path='/sign-up' element={<Signup />} />
        <Route path='/sign-in' element={<Signin />} />
        <Route path='/agent' element={<AgentLayout />}>
          <Route path='dashboard' element={<Dashboard />} />
          <Route path="my-properties" element={<MyProperties/>}/>
          <Route path="basic-details" element={<BasicDetailsForm/>}/>
          <Route path="property-details" element={<PropertyDetails/>}/>
          <Route path="configuration" element={<Configuration/>}/>
          <Route path="upload-media" element={<UploadMedia/>}/>
          <Route path="document" element={<Document/>}/>
          <Route path="review" element={<Review/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
