// react-router-dom నుండి essential routing components ని import చేసుకుంటున్నాము
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
const BMICalculator = lazy(() => import('./components/BMICalculator'));
import './components/BMICalculator.css'

function Layout() {

  return (
    <div>
      <Suspense fallback={<div>Loading</div>}>
        < Outlet />
      </Suspense>
    </div>

  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/", // Home Page
        element: <BMICalculator />,
      },
    ],
  },
]);

function App() {
  return < RouterProvider router={router} />;
}


export default App;
