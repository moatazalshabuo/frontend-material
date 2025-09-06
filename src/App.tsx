import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import { AuthContext } from "./context/AuthContext";
import RouteAuth from "./hooks/RouteAuth";
import SearchAi from "./pages/Search/SearchAi";
import { ProductDetails } from "./pages/Product/ProductDetils";
import SmartSearchChat from "./pages/Search/ChatSearch";
import { SearchProvider } from "./context/SearchContext";
import StoresPage from "./pages/Stores";
import { ChatProvider } from "./context/ChatContext";
import StorePage from "./pages/Stores/storePage";
import { ProductProvider } from "./context/ProductContext";
import Requests from "./pages/Stores/Requests";
import ManageRequests from "./pages/Requests";
import RequestInvoicePage from "./pages/Requests/RequestDetiles";
import RequestsListPage from "./pages/Requests/RequestByStore";
import StoreRequests from "./pages/Requests/StoreRequests";
import ExternalRequestsPage from "./pages/Stores/externalRequest";
import { ERquestProvider } from "./context/ERequestsContext";
import ManageExternalRequestsPage from "./pages/ExternalRequest/indext";
import DuplicatedLevels from "./pages/groupingItem";
import ExpiredItem from "./pages/ExpireItems";
// import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <>
      <Router>
        <AuthContext>
          <SearchProvider>
            <ChatProvider>
              <ScrollToTop />
              <Routes>
                {/* Dashboard Layout */}
                <Route element={<RouteAuth />}>
                  <Route element={<AppLayout />}>
                    <Route index path="/" element={<Home />} />

                    {/* Search Page */}
                    <Route
                      path="/search"
                      element={
                        <ProductProvider>
                          <SearchAi />
                        </ProductProvider>
                      }
                    />
                    <Route path="/chat-search" element={<SmartSearchChat />} />
                    <Route path="/stores" element={<StoresPage></StoresPage>} />
                    <Route
                      path="/store/:id"
                      element={<StorePage></StorePage>}
                    />
                    <Route path="/requests" element={<Requests></Requests>} />
                    <Route
                      path="/external-request"
                      element={
                        <ERquestProvider>
                          <ExternalRequestsPage></ExternalRequestsPage>
                        </ERquestProvider>
                      }
                    />
                    <Route
                      path="/manage-external-request"
                      element={
                        <ERquestProvider>
                          <ManageExternalRequestsPage />
                        </ERquestProvider>
                      }
                    />
                    <Route
                      path="/group-material"
                      element={
                
                          <DuplicatedLevels />
                      }
                    />
                    {/* Product Pages */}
                    <Route
                      path="/product/:id"
                      element={<ProductDetails />}
                    ></Route>
                    <Route
                      path="/manage-requests/"
                      element={<ManageRequests />}
                    ></Route>
                    <Route
                      path="/manage-requests/:id"
                      element={<StoreRequests />}
                    ></Route>
                    <Route
                      path="/stores-request"
                      element={<RequestsListPage />}
                    ></Route>
                    <Route
                      path="/request/:id"
                      element={<RequestInvoicePage />}
                    ></Route>
                    <Route
                      path="/expired-items"
                      element={<ExpiredItem />}
                    ></Route>
                    {/* Others Page */}
                    <Route path="/profile" element={<UserProfiles />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/blank" element={<Blank />} />

                    {/* Forms */}
                    <Route path="/form-elements" element={<FormElements />} />

                    {/* Tables */}
                    <Route path="/basic-tables" element={<BasicTables />} />

                    {/* Ui Elements */}
                    <Route path="/alerts" element={<Alerts />} />
                    <Route path="/avatars" element={<Avatars />} />
                    <Route path="/badge" element={<Badges />} />
                    <Route path="/buttons" element={<Buttons />} />
                    <Route path="/images" element={<Images />} />
                    <Route path="/videos" element={<Videos />} />

                    {/* Charts */}
                    <Route path="/line-chart" element={<LineChart />} />
                    <Route path="/bar-chart" element={<BarChart />} />
                  </Route>
                </Route>
                {/* Auth Layout */}
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Fallback Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ChatProvider>
          </SearchProvider>
        </AuthContext>
      </Router>
    </>
  );
}
