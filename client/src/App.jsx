import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/common/PrivateRoute/PrivateRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Notes from './pages/notes/Notes';
import NoteDetail from './pages/notes/NoteDetail';
import CreateNote from './pages/notes/CreateNote';
import Header from './components/layout/Header/Header';
import './styles/main.scss';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/notes"
            element={
              <PrivateRoute>
                <Notes />
              </PrivateRoute>
            }
          />
          <Route
            path="/notes/create"
            element={
              <PrivateRoute>
                <CreateNote />
              </PrivateRoute>
            }
          />
          <Route
            path="/notes/:id"
            element={
              <PrivateRoute>
                <NoteDetail />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/notes" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;