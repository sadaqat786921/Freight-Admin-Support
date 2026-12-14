import { createBrowserRouter, createHashRouter, Navigate } from "react-router"
const createRouter = import.meta.env.VITE_HASH_ROUTER ? createHashRouter : createBrowserRouter
import AuthLayout from "@/layouts/AuthLayout"
import DashboardLayout from "@/layouts/DashboardLayout"
import ProtectedRoute from "@/router/ProtectedRoute"
import Text from "@/components/ui/Text"
import { routes, providerRoutes } from "@/router/routes"
export const router = createRouter([
  {
    element: <AuthLayout />,
    hydrateFallbackElement: (
      <Text
        role="status"
        className="flex min-h-screen items-center justify-center text-body"
      >
        Loading…
      </Text>
    ),
    children: [
      {
        path: routes.login,
        lazy: async () => ({
          Component: (await import("@/pages/auth/Login")).default,
        }),
      },
      {
        path: routes["forgot-password"],
        lazy: async () => ({
          Component: (await import("@/pages/auth/ForgotPassword")).default,
        }),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    hydrateFallbackElement: (
      <Text
        role="status"
        className="flex min-h-screen items-center justify-center text-body"
      >
        Loading…
      </Text>
    ),
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Navigate to={routes.dashboard} replace /> },
          {
            path: routes["dashboard"],
            lazy: async () => ({
              Component: (await import("@/pages/Dashboard")).default,
            }),
          },
          {
            path: routes["find-leads"],
            lazy: async () => ({
              Component: (await import("@/pages/FindLeads")).default,
            }),
          },
          {
            path: routes["my-leads"],
            lazy: async () => ({
              Component: (await import("@/pages/MyLeads")).default,
            }),
          },
          {
            path: routes["pipeline"],
            lazy: async () => ({
              Component: (await import("@/pages/Pipeline")).default,
            }),
          },
          {
            path: routes["messages"],
            lazy: async () => ({
              Component: (await import("@/pages/Messages")).default,
            }),
          },
          {
            path: routes["reports"],
            lazy: async () => ({
              Component: (await import("@/pages/Reports")).default,
            }),
          },
          {
            path: routes["settings"],
            lazy: async () => ({
              Component: (await import("@/pages/Settings")).default,
            }),
          },
          {
            path: routes["automation"],
            lazy: async () => ({
              Component: (await import("@/pages/Automation")).default,
            }),
          },
          { path: "/email-orders", lazy: async () => ({ Component: (await import("@/phase2/pages/EmailOrders")).default }) },
          { path: "/email-orders/:id", lazy: async () => ({ Component: (await import("@/phase2/pages/EmailOrders")).EmailOrderDetail }) },
          { path: "/sites", lazy: async () => ({ Component: (await import("@/phase2/pages/Sites")).default }) },
          { path: "/sites/:id", lazy: async () => ({ Component: (await import("@/phase2/pages/Sites")).SiteDetail }) },
          {
            path: "/today",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Today")).default,
            }),
          },
          {
            path: "/customers",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Customers")).default,
            }),
          },
          {
            path: "/customers/:id",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/CustomerDetail")).default,
            }),
          },
          {
            path: "/carriers",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Carriers")).default,
            }),
          },
          {
            path: "/carriers/:id",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/CarrierDetail")).default,
            }),
          },
          {
            path: "/deliveries",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Deliveries")).default,
            }),
          },
          {
            path: "/deliveries/:id",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/DeliveryDetail")).default,
            }),
          },
          {
            path: "/drivers/:id",
            lazy: async () => ({ Component: (await import("@/phase2/pages/Fleet")).DriverDetail }),
          },
          {
            path: "/vans/:id",
            lazy: async () => ({ Component: (await import("@/phase2/pages/Fleet")).VanDetail }),
          },
          {
            path: "/payments/:kind/:id",
            lazy: async () => ({ Component: (await import("@/phase2/pages/PaymentDetail")).default }),
          },
          {
            path: "/calls/:id",
            lazy: async () => ({ Component: (await import("@/phase2/pages/Calls")).CallDetail }),
          },
          {
            path: "/alerts",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Alerts")).default,
            }),
          },
          {
            path: "/calls",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Calls")).default,
            }),
          },
          {
            path: "/support",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Support")).default,
            }),
          },
          {
            path: "/payments",
            lazy: async () => ({
              Component: (await import("@/phase2/pages/Payments")).default,
            }),
          },
          {
            path: providerRoutes.findLeads,
            lazy: async () => ({
              Component: (await import("@/pages/FindLeads")).default,
            }),
          },
          {
            path: providerRoutes.myLeads,
            lazy: async () => ({
              Component: (await import("@/pages/MyLeads")).default,
            }),
          },
          {
            path: providerRoutes.pipeline,
            lazy: async () => ({
              Component: (await import("@/pages/Pipeline")).default,
            }),
          },
          {
            path: providerRoutes.messages,
            lazy: async () => ({
              Component: (await import("@/pages/Messages")).default,
            }),
          },
          {
            path: providerRoutes.reports,
            lazy: async () => ({
              Component: (await import("@/pages/Reports")).default,
            }),
          },
        ],
      },
    ],
  },
  { path: "/portal", lazy: async () => ({ Component: (await import("@/phase2/external/PortalHome")).default }) },
  { path: "/portal/customer/signup", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerSignup }) },
  { path: "/portal/carrier/signup", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierSignup }) },
  { path: "/portal/customer-app", lazy: async () => ({ Component: (await import("@/phase2/external/mobile")).CustomerApp }) },
  { path: "/portal/carrier-app", lazy: async () => ({ Component: (await import("@/phase2/external/mobile")).CarrierApp }) },
  { path: "/portal/driver-app", lazy: async () => ({ Component: (await import("@/phase2/external/mobile")).DriverApp }) },
  {
    path: "/portal/customer",
    lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerLayout }),
    children: [
      { index: true, lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerHome }) },
      { path: "new", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerNewDelivery }) },
      { path: "deliveries", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerDeliveries }) },
      { path: "deliveries/:id", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerTrack }) },
      { path: "documents", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerDocuments }) },
      { path: "help", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerHelp }) },
      { path: "account", lazy: async () => ({ Component: (await import("@/phase2/external/customer")).CustomerAccount }) },
    ],
  },
  {
    path: "/portal/carrier",
    lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierLayout }),
    children: [
      { index: true, lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierHome }) },
      { path: "jobs/:id", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierJob }) },
      { path: "fleet", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierFleet }) },
      { path: "fleet/:kind/:id", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierFleetItem }) },
      { path: "payments", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierPayments }) },
      { path: "report", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierReport }) },
      { path: "account", lazy: async () => ({ Component: (await import("@/phase2/external/carrier")).CarrierAccount }) },
    ],
  },
  { path: "*", element: <Navigate to={routes.dashboard} replace /> },
])
