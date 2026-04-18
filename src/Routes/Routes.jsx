import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from './../Pages/Wishlist';

// name export
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage/>,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('./furnitureData.json'),
      },
      {
        path: "/products",
        element: <Products />,
        loader: () => fetch('./furnitureData.json'),
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
    ],
  },
  {
    path: '*',
    element: <ErrorPage/>
  }
]);
export default router;
