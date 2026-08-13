import { useState } from 'react' 
import './App.css'
import { RouterProvider } from 'react-router'
import router from './routes/routes'
import { ToastContainer } from 'react-fox-toast'

function App() { 

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <RouterProvider router={router} />,
    </>
  );
}

export default App
