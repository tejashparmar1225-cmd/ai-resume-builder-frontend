// src/App.jsx

import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import Providers from './app/providers';
import router from "@/app/router";
import PageLoader from "@/components/loaders/PageLoader";
import useTheme from "@/hooks/useTheme";

/* ==========================
   APP ROOT
========================== */

function App() {
  // Applies light/dark/system theme class
  useTheme();

  return (
    <Suspense fallback={ <PageLoader message="Loading application..." /> } >
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </Suspense>
  );
}

export default App;