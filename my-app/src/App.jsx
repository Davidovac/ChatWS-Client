import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import NotificationComponentlk from "./pages/notify";
import './style.scss';

const App = () => {
  return (
    <div id="main-container">
      <BrowserRouter>
        <Routes>
          <Route path="/notificationHub" element={<NotificationComponentlk />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
  
}

export default App;
