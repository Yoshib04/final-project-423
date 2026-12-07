import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { About } from './pages/About.jsx';
import { Work } from './pages/Work.jsx';
import { WorkCategory } from './pages/WorkCategory.jsx';
import { FeaturedWork } from './pages/FeaturedWork.jsx';
import { FAQ } from './pages/FAQ.jsx';
import { Contact } from './pages/Contact.jsx';
import { SignIn } from './pages/SignIn.jsx';
import { RequestAccount } from './pages/RequestAccount.jsx';
import { RequestPending } from './pages/RequestPending.jsx';
import { Account } from './pages/Account.jsx';
import { YourContent } from './pages/YourContent.jsx';
import { YourPhotos } from './pages/YourPhotos.jsx';
import { YourVideos } from './pages/YourVideos.jsx';
import { WebsitesBrand } from './pages/WebsitesBrand.jsx';
import { AdminOverview } from './pages/admin/AdminOverview.jsx';
import { AdminAccounts } from './pages/admin/AdminAccounts.jsx';
import { AdminAccountDetails } from './pages/admin/AdminAccountDetails.jsx';
import { AdminContentList } from './pages/admin/AdminContentList.jsx';
import { AdminCompanyContent } from './pages/admin/AdminCompanyContent.jsx';
import { AdminFeatured } from './pages/admin/AdminFeatured.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public Showcase */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/work" element={<Layout><Work /></Layout>} />
      <Route path="/work/featured" element={<Layout><FeaturedWork /></Layout>} />
      <Route path="/work/:categoryId" element={<Layout><WorkCategory /></Layout>} />
      <Route path="/faq" element={<Layout><FAQ /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />

      {/* Auth & Account Flow */}
      <Route path="/sign-in" element={<Layout><SignIn /></Layout>} />
      <Route path="/request-account" element={<Layout><RequestAccount /></Layout>} />
      <Route path="/request-pending" element={<Layout><RequestPending /></Layout>} />
      <Route path="/account" element={<Layout><Account /></Layout>} />

      {/* Client Portal */}
      <Route path="/your-content" element={<Layout><YourContent /></Layout>} />
      <Route path="/your-content/photos" element={<Layout><YourPhotos /></Layout>} />
      <Route path="/your-content/videos" element={<Layout><YourVideos /></Layout>} />
      <Route path="/your-content/websites-brand" element={<Layout><WebsitesBrand /></Layout>} />

      {/* Admin Hub */}
      <Route path="/admin" element={<Layout><AdminOverview /></Layout>} />
      <Route path="/admin/accounts" element={<Layout><AdminAccounts /></Layout>} />
      <Route path="/admin/accounts/:companyId" element={<Layout><AdminAccountDetails /></Layout>} />
      <Route path="/admin/content" element={<Layout><AdminContentList /></Layout>} />
      <Route path="/admin/content/:companyId" element={<Layout><AdminCompanyContent /></Layout>} />
      <Route path="/admin/featured" element={<Layout><AdminFeatured /></Layout>} />
    </Routes>
  );
}
