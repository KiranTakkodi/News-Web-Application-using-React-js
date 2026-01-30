
import News from './components/News';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoadingBar from "react-top-loading-bar";
import "./App.css"
import { useState } from 'react';


export default function App() {
// dbe57b028aeb41e285a226a94865f7a7
  let ApiKey = "72d5245755a84814b64e82867e0b8a49"
  const [progress, setProgress] = useState(0);
  const [mode, setMode] = useState("dark");

  return (
    <div>
      <Navbar mode={mode} setMode={setMode} />
      <LoadingBar
        height={3}
        color="#f11946"
        progress={progress}
      />
      <Routes>
        <Route path="/general" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="general" category="general" />} />
        <Route path="/sports" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="sport" category="sports" />} />
        <Route path="/technology" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="technology" category="technology" />} />
        <Route path="/business" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="business" category="business" />} />
        <Route path="/entertainment" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="entertainment" category="entertainment" />} />
        <Route path="/health" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="health" category="health" />} />
        <Route path="/science" element={<News setProgress={setProgress} pageSize="8" mode={mode} ApiKey={ApiKey} key="science" category="science" />} />



      </Routes>
    </div>
  );
}

