import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes, Router } from "react-router-dom";
import { About } from "./pages/About.tsx";
import { Home } from "./pages/Home.tsx";
import { UserContextProvider } from "./contexts/UserContext.tsx";
import { Provider } from "react-redux";
import { store } from "./lib/store.ts";
import { Donate } from "./pages/Donate.tsx";
import { WhatWeDo } from "./pages/WhatWeDo.tsx";
import { Media } from "./pages/Media.tsx";
import { News } from "./pages/News.tsx";
import { Event } from "./pages/Event.tsx";
import { Error } from "./pages/Error.tsx";



createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
        
        <Route
      path="/"
      element={
        <UserContextProvider>
          <Home />
        </UserContextProvider>
      }
    />
    <Route
      path="/news/:id"
      element={
        <UserContextProvider>
          <News />
        </UserContextProvider>
      }
    />
    <Route
      path="/events/:id"
      element={
        <UserContextProvider>
          <Event />
        </UserContextProvider>
      }
    />
          <Route
            path="/about"
            element={
              <UserContextProvider>
                <About />
              </UserContextProvider>
            }
          />
          <Route
            path="/what-we-do"
            element={
              <UserContextProvider>
                <WhatWeDo />
                </UserContextProvider>
            }
          ></Route>
          <Route
            path="/media"
            element={
              <UserContextProvider>
                <Media />
                </UserContextProvider>
            }
          />
          <Route
            path="/donate"
            element={
              <UserContextProvider>
                <Donate />
                </UserContextProvider>
            }
          />
          <Route
            path="*"
            element={
              <UserContextProvider>
                <Error />
              </UserContextProvider>
            }
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
