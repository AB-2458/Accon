import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Newspaper, 
  Users, 
  Briefcase, 
  Award, 
  MessageSquare, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit 
} from 'lucide-react';
import { newsAPI, clientsAPI, servicesAPI, certificationsAPI, contactAPI } from '../services/api';

const AdminDashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login');
    }
  }, [user, loading, navigate]);

  if (loading || !user) return <div className="p-20 text-center">Loading Dashboard...</div>;

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '' },
    { name: 'News/Blogs', icon: <Newspaper size={20} />, path: 'news' },
    { name: 'Clients', icon: <Users size={20} />, path: 'clients' },
    { name: 'Services', icon: <Briefcase size={20} />, path: 'services' },
    { name: 'Certifications', icon: <Award size={20} />, path: 'certs' },
    { name: 'Enquiries', icon: <MessageSquare size={20} />, path: 'messages' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 pt-16">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:block">
        <div className="p-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Main Menu</h2>
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={`/admin/dashboard/${item.path}`}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                  (location.pathname === `/admin/dashboard/${item.path}` || 
                   (item.path === '' && location.pathname === '/admin/dashboard'))
                    ? 'bg-accu-red text-white shadow-lg shadow-accu-red/20'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-semibold">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-100">
          <button 
            onClick={logout}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 w-full transition-all"
          >
            <LogOut size={20} />
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="news" element={<NewsManager />} />
          <Route path="clients" element={<ClientsManager />} />
          <Route path="services" element={<ServicesManager />} />
          <Route path="certs" element={<CertsManager />} />
          <Route path="messages" element={<MessagesManager />} />
        </Routes>
      </main>
    </div>
  );
};

// --- Sub-components (Simplified for brevity but functional) ---

const Overview = () => (
  <div className="animate-fade-in">
    <h1 className="text-3xl font-bold mb-8">Welcome back, Admin</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: 'Total Enquiries', value: '42', color: 'bg-blue-500' },
        { label: 'Published News', value: '12', color: 'bg-red-500' },
        { label: 'Active Clients', value: '156', color: 'bg-green-500' },
      ].map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-gray-500 font-medium mb-1">{stat.label}</div>
          <div className="text-3xl font-bold">{stat.value}</div>
        </div>
      ))}
    </div>
  </div>
);

const NewsManager = () => {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', image: '' });

  const fetchItems = async () => {
    const res = await newsAPI.getAll();
    setItems(res.data);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await newsAPI.create(formData);
    setShowForm(false);
    setFormData({ title: '', content: '', image: '' });
    fetchItems();
  };

  const handleDelete = async (id) => {
     if(window.confirm('Delete this item?')) {
       await newsAPI.delete(id);
       fetchItems();
     }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Manage News</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center space-x-2">
          <Plus size={20} />
          <span>Add New</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 space-y-4">
          <input 
            type="text" placeholder="Title" required
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-accu-red outline-none"
            value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
          />
          <textarea 
            placeholder="Content" required rows="4"
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-accu-red outline-none"
            value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}
          />
          <input 
            type="text" placeholder="Image URL"
            className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-accu-red outline-none"
            value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})}
          />
          <div className="flex space-x-4">
            <button type="submit" className="btn-primary">Save Post</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 rounded-md border text-gray-500">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-bold text-gray-700">Title</th>
              <th className="px-6 py-4 font-bold text-gray-700">Date</th>
              <th className="px-6 py-4 font-bold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(item => (
              <tr key={item._id}>
                <td className="px-6 py-4 font-medium">{item.title}</td>
                <td className="px-6 py-4 text-gray-500">{new Date(item.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 flex space-x-4">
                  <button className="text-accu-blue hover:text-blue-700"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(item._id)} className="text-accu-red hover:text-red-700"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ClientsManager = () => {
    // Similar implementation to NewsManager
    return <div className="p-8 bg-white rounded-2xl border border-dashed border-gray-300 text-center text-gray-400">Client Management Panel ready for implementation.</div>;
};

const ServicesManager = () => {
    return <div className="p-8 bg-white rounded-2xl border border-dashed border-gray-300 text-center text-gray-400">Service Management Panel ready for implementation.</div>;
};

const CertsManager = () => {
    return <div className="p-8 bg-white rounded-2xl border border-dashed border-gray-300 text-center text-gray-400">Certification Management Panel ready for implementation.</div>;
};

const MessagesManager = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await contactAPI.getMessages();
      setMessages(res.data);
    };
    fetch();
  }, []);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-8">Enquiries</h2>
      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-lg">{msg.subject || 'No Subject'}</h4>
                <p className="text-sm text-gray-500">From: {msg.name} ({msg.email})</p>
              </div>
              <span className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleString()}</span>
            </div>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-xl">{msg.message}</p>
          </div>
        ))}
        {messages.length === 0 && <p className="text-center text-gray-400 py-10">No messages found.</p>}
      </div>
    </div>
  );
};

export default AdminDashboard;
