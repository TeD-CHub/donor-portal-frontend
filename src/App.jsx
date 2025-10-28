import React, { useState } from 'react';
// We import our icons from lucide-react
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  Heart, 
  Search, 
  User, 
  ArrowLeft, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin
} from 'lucide-react';

// --- MOCK DATA ---
// This data simulates what your backend API will one day provide.

const mockDonors = [
  {
    id: 1,
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "555-1234",
    address: "123 Main St, Anytown, USA 12345",
    joinDate: "2023-01-15",
    type: "Individual",
  },
  {
    id: 2,
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "555-5678",
    address: "456 Oak Ave, Sometown, USA 54321",
    joinDate: "2023-02-20",
    type: "Individual",
  },
  {
    id: 3,
    name: "TechCorp Inc.",
    email: "contact@techcorp.com",
    phone: "555-9012",
    address: "789 Tech Blvd, BizCity, USA 67890",
    joinDate: "2023-03-10",
    type: "Corporate",
  },
  {
    id: 4,
    name: "Alice Johnson",
    email: "alice.j@example.com",
    phone: "555-3456",
    address: "101 Maple Dr, Yourtown, USA 10101",
    joinDate: "2023-04-05",
    type: "Individual",
  },
  {
    id: 5,
    name: "Bob Lee",
    email: "bob.lee@example.com",
    phone: "555-7890",
    address: "202 Pine St, Myburg, USA 20202",
    joinDate: "2023-05-22",
    type: "Individual",
  },
];

const mockCampaigns = [
  { id: 1, name: "Spring Gala 2024", goal: 25000 },
  { id: 2, name: "Annual Fund Drive", goal: 75000 },
  { id: 3, name: "Community Food Bank", goal: 10000 },
];

const mockDonations = [
  { id: 101, donorId: 1, amount: 100.00, date: "2024-03-10", type: "Monetary", campaignId: 1 },
  { id: 102, donorId: 2, amount: 50.00, date: "2024-03-12", type: "Monetary", campaignId: 2 },
  { id: 103, donorId: 1, amount: 250.00, date: "2024-05-01", type: "Sponsorship", campaignId: 1 },
  { id: 104, donorId: 3, amount: 1500.00, date: "2024-05-05", type: "Corporate", campaignId: 2 },
  { id: 105, donorId: 4, amount: 75.00, date: "2024-05-15", type: "Monetary", campaignId: 3 },
  { id: 106, donorId: 2, amount: 100.00, date: "2024-06-01", type: "Monetary", campaignId: 2 },
  { id: 107, donorId: 5, amount: 25.00, date: "2024-06-05", type: "Monetary", campaignId: 3 },
  { id: 108, donorId: 1, amount: 50.00, date: "2024-06-10", type: "Monetary", campaignId: 3 },
];

// --- HELPER FUNCTIONS ---
// These functions help us look up related data

const getDonorName = (donorId) => mockDonors.find(d => d.id === donorId)?.name || "Unknown Donor";
const getCampaignName = (campaignId) => mockCampaigns.find(c => c.id === campaignId)?.name || "N/A";
const formatCurrency = (amount) => `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const formatDate = (dateString) => new Date(dateString).toLocaleDateString();

// --- MAIN APP COMPONENT ---

export default function App() {
  // We use state to manage navigation instead of React Router for this single-file prototype.
  // page: 'dashboard', 'donors', 'donor-detail', 'donations'
  const [page, setPage] = useState('dashboard');
  const [selectedDonorId, setSelectedDonorId] = useState(null);

  /**
   * Main navigation function to change pages.
   * @param {string} newPage - The page to navigate to.
   * @param {number | null} [id=null] - An optional ID (e.g., a donor ID) to pass to the page.
   */
  const navigate = (newPage, id = null) => {
    setPage(newPage);
    if (id) {
      setSelectedDonorId(id);
    }
  };

  return (
    <Layout currentPage={page} navigate={navigate} selectedDonorId={selectedDonorId} />
  );
}

// --- LAYOUT COMPONENTS ---

/**
 * The main layout shell, which includes the Sidebar, Header, and main content area.
 */
function Layout({ currentPage, navigate, selectedDonorId }) {
  const pageTitleMap = {
    'dashboard': 'Dashboard',
    'donors': 'Donors',
    'donor-detail': 'Donor Details',
    'donations': 'Donations'
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar currentPage={currentPage} navigate={navigate} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <Header title={pageTitleMap[currentPage] || 'Dashboard'} />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6 md:p-8">
          {/* This switch renders the correct page component based on the 'currentPage' state */}
          {(() => {
            switch (currentPage) {
              case 'dashboard':
                return <Dashboard navigate={navigate} />;
              case 'donors':
                return <Donors navigate={navigate} />;
              case 'donor-detail':
                return <DonorDetail donorId={selectedDonorId} navigate={navigate} />;
              case 'donations':
                return <Donations />;
              default:
                return <Dashboard navigate={navigate} />;
            }
          })()}
        </main>
      </div>
    </div>
  );
}

/**
 * The persistent sidebar navigation.
 */
function Sidebar({ currentPage, navigate }) {
  return (
    <div className="hidden md:flex md:flex-col md:w-64 bg-white shadow-lg">
      <div className="flex items-center justify-center h-20 shadow-sm">
        <Heart className="h-8 w-8 text-blue-600" />
        <span className="ml-2 text-2xl font-semibold text-gray-800">DonorPortal</span>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavLink
          label="Dashboard"
          icon={<LayoutDashboard className="h-5 w-5" />}
          page="dashboard"
          currentPage={currentPage}
          navigate={navigate}
        />
        <NavLink
          label="Donors"
          icon={<Users className="h-5 w-5" />}
          page="donors"
          currentPage={currentPage}
          navigate={navigate}
        />
        <NavLink
          label="Donations"
          icon={<DollarSign className="h-5 w-5" />}
          page="donations"
          currentPage={currentPage}
          navigate={navigate}
        />
      </nav>
    </div>
  );
}

/**
 * A reusable navigation link component for the sidebar.
 */
function NavLink({ label, icon, page, currentPage, navigate }) {
  const isActive = currentPage === page;
  
  return (
    <button
      onClick={() => navigate(page)}
      className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {icon}
      <span className="ml-3 font-medium">{label}</span>
    </button>
  );
}

/**
 * The top header bar.
 */
function Header({ title }) {
  return (
    <header className="flex justify-between items-center h-20 px-6 bg-white shadow-sm z-10">
      <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200">
          <Search className="h-5 w-5" />
        </button>
        <div className="flex items-center space-x-2">
          <User className="h-8 w-8 p-1.5 text-blue-600 bg-blue-100 rounded-full" />
          <span className="hidden md:block font-medium text-gray-700">Admin User</span>
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
}

// --- PAGE COMPONENTS ---

/**
 * Dashboard Page
 * Shows overview statistics and recent activity.
 */
function Dashboard({ navigate }) {
  // Calculate statistics from mock data
  const totalRevenue = mockDonations.reduce((acc, d) => acc + d.amount, 0);
  const totalDonors = mockDonors.length;
  const avgDonation = totalRevenue / mockDonations.length;
  const recentDonations = [...mockDonations]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={<DollarSign className="h-8 w-8 text-green-500" />}
        />
        <StatCard
          title="Total Donors"
          value={totalDonors}
          icon={<Users className="h-8 w-8 text-blue-500" />}
        />
        <StatCard
          title="Average Donation"
          value={formatCurrency(avgDonation)}
          icon={<Heart className="h-8 w-8 text-red-500" />}
        />
      </div>

      {/* Recent Donations Table */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Donations</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentDonations.map((donation) => (
                <tr key={donation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button 
                      onClick={() => navigate('donor-detail', donation.donorId)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                      {getDonorName(donation.donorId)}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatCurrency(donation.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(donation.date)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{getCampaignName(donation.campaignId)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable Stat Card component for the Dashboard.
 */
function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
      <div className="flex-shrink-0 p-3 bg-gray-100 rounded-full">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

/**
 * Donors Page
 * Shows a searchable list of all donors.
 */
function Donors({ navigate }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDonors = mockDonors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {/* Search and Add Button */}
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search donors by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        <button className="ml-4 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-200">
          Add New Donor
        </button>
      </div>

      {/* Donors Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredDonors.map((donor) => (
              <tr key={donor.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{donor.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donor.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donor.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    donor.type === 'Corporate' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {donor.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => navigate('donor-detail', donor.id)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Donor Detail Page
 * Shows detailed information and donation history for a single donor.
 */
function DonorDetail({ donorId, navigate }) {
  const donor = mockDonors.find(d => d.id === donorId);
  const donorDonations = mockDonations
    .filter(d => d.donorId === donorId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalGiven = donorDonations.reduce((acc, d) => acc + d.amount, 0);

  if (!donor) {
    return (
      <div>
        <button
          onClick={() => navigate('donors')}
          className="flex items-center mb-4 px-3 py-1 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          Back to Donors
        </button>
        <p className="text-center text-gray-600">Donor not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('donors')}
        className="flex items-center mb-4 px-3 py-1 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm shadow-sm"
      >
        <ArrowLeft className="h-4 w-4 mr-1.5" />
        Back to Donors
      </button>

      {/* Donor Info Card */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-gray-200 pb-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{donor.name}</h2>
            <p className="text-sm text-gray-500">Joined: {formatDate(donor.joinDate)}</p>
          </div>
          <div className="mt-4 md:mt-0 md:text-right">
             <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Contributions</p>
             <p className="text-3xl font-bold text-green-600">{formatCurrency(totalGiven)}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <InfoItem icon={<Mail className="h-4 w-4 text-gray-500"/>} label="Email" value={donor.email} />
            <InfoItem icon={<Phone className="h-4 w-4 text-gray-500"/>} label="Phone" value={donor.phone} />
          </div>
          <div className="space-y-2">
            <InfoItem icon={<MapPin className="h-4 w-4 text-gray-500"/>} label="Address" value={donor.address} />
          </div>
        </div>
      </div>

      {/* Donation History Table */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Donation History</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {donorDonations.map((donation) => (
                <tr key={donation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(donation.date)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatCurrency(donation.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donation.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{getCampaignName(donation.campaignId)}</td>
                </tr>
              ))}
              {donorDonations.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No donations recorded for this donor.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex">
      <div className="flex-shrink-0 w-6 pt-0.5">{icon}</div>
      <div className="ml-2">
        <p className="font-medium text-gray-800">{label}</p>
        <p className="text-gray-600">{value}</p>
      </div>
    </div>
  )
}

/**
 * Donations Page
 * Shows a searchable/filterable list of ALL donations.
 */
function Donations() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Combine data for easier filtering
  const allDonations = mockDonations.map(donation => ({
    ...donation,
    donorName: getDonorName(donation.donorId),
    campaignName: getCampaignName(donation.campaignId)
  })).sort((a, b) => new Date(b.date) - new Date(a.date));

  const filteredDonations = allDonations.filter(donation =>
    donation.donorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.campaignName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search by donor or campaign..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
        <div className="flex gap-2">
           <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
             <option value="">All Types</option>
             <option value="Monetary">Monetary</option>
             <option value="Sponsorship">Sponsorship</option>
             <option value="Corporate">Corporate</option>
           </select>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-200">
              Log New Donation
            </button>
        </div>
      </div>

      {/* Donations Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredDonations.map((donation) => (
              <tr key={donation.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{donation.donorName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donation.campaignName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatCurrency(donation.amount)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donation.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(donation.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

