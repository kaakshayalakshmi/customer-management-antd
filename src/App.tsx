import {
  App as AntApp,
  Breadcrumb,
  ConfigProvider,
  Layout,
  Menu,
  Tag,
} from "antd";
import "antd/dist/reset.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";
import CustomerManagement, {
  CreateCustomerPage,
  CustomerDetailsPage,
} from "./pages/CustomerManagement";
import "./App.css";

function Workspace() {
  const { pathname } = useLocation();
  const creating = pathname === "/customers/new";
  const title = creating
    ? "New customer"
    : pathname.endsWith("/edit")
      ? "Edit customer"
      : pathname === "/customers"
        ? "Directory"
        : "Customer details";
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Sider breakpoint="lg" collapsedWidth={0} width={224}>
        <div className="brand">Nexa Bank</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[creating ? "new" : "list"]}
          items={[
            {
              key: "list",
              label: <Link to="/customers">Customer directory</Link>,
            },
            {
              key: "new",
              label: <Link to="/customers/new">New customer</Link>,
            },
          ]}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Header className="bar">
          <strong>Customer management</strong>
          <Tag color="cyan">Local demo</Tag>
        </Layout.Header>
        <Layout.Content className="workspace">
          <Breadcrumb
            items={[
              { title: <Link to="/customers">Customers</Link> },
              { title },
            ]}
          />
          <Routes>
            <Route path="/customers" element={<CustomerManagement />}>
              <Route path=":id" element={<CustomerDetailsPage />} />
            </Route>
            <Route path="/customers/new" element={<CreateCustomerPage />} />
            <Route
              path="/customers/:id/edit"
              element={<CustomerDetailsPage editing />}
            />
            <Route path="*" element={<Navigate to="/customers" replace />} />
          </Routes>
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
export default function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#006d68",
          borderRadius: 8,
          colorBgLayout: "#f3f6fa",
          colorText: "#182e44",
        },
      }}
    >
      <AntApp>
        <BrowserRouter>
          <Workspace />
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  );
}
