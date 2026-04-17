import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import SearchDonors from "./pages/SearchDonors.jsx";
import DonationRequests from "./pages/DonationRequests.jsx";
import RequestDetails from "./pages/RequestDetails.jsx";

import DashboardLayout from "./pages/dashboard/DashboardLayout.jsx";
import DashboardHome from "./pages/dashboard/DashboardHome.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import CreateRequest from "./pages/dashboard/CreateRequest.jsx";
import MyRequests from "./pages/dashboard/MyRequests.jsx";
import AllUsers from "./pages/dashboard/AllUsers.jsx";
import AllRequests from "./pages/dashboard/AllRequests.jsx";
import Funding from "./pages/dashboard/Funding.jsx";

import NotFound from "./pages/NotFound.jsx";
import { PrivateRoute, RoleRoute } from "./components/Guards.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/donation-requests" element={<DonationRequests />} />
          <Route path="/search" element={<SearchDonors />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Private public-facing details */}
          <Route
            path="/requests/:id"
            element={
              <PrivateRoute>
                <RequestDetails />
              </PrivateRoute>
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard/*"
            element={
              <PrivateRoute>
                <DashboardLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<Profile />} />
            <Route path="funding" element={<Funding />} />

            {/* Donor only */}
            <Route
              path="create-donation-request"
              element={
                <RoleRoute allow={["donor"]}>
                  <CreateRequest />
                </RoleRoute>
              }
            />
            <Route
              path="my-donation-requests"
              element={
                <RoleRoute allow={["donor"]}>
                  <MyRequests />
                </RoleRoute>
              }
            />

            {/* Admin */}
            <Route
              path="all-users"
              element={
                <RoleRoute allow={["admin"]}>
                  <AllUsers />
                </RoleRoute>
              }
            />
            <Route
              path="all-blood-donation-request"
              element={
                <RoleRoute allow={["admin", "volunteer"]}>
                  <AllRequests />
                </RoleRoute>
              }
            />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
