// src/App.jsx
import { RouterProvider } from 'react-router-dom';
import router from './routes';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  return (
    <RouterProvider router={router}>
      <ScrollToTop />
    </RouterProvider>
  );
}

export default App;