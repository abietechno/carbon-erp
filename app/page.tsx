'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Box, 
  ChevronDown, 
  CreditCard, 
  LayoutDashboard, 
  LogOut, 
  Menu, 
  Search, 
  Settings, 
  ShoppingCart, 
  Users,
  Sun,
  Moon
} from 'lucide-react';
import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
  Legend, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  LineChart,
  Line
} from 'recharts';
import { salesData, inventoryData, financeSummary, recentTransactions } from '@/lib/data';

// --- Carbon System Inspired Colors ---
export default function ERPDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');
    const shouldBeDark = storedTheme === 'dark' || (!storedTheme && isSystemDark);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(shouldBeDark);
    if (shouldBeDark) document.documentElement.classList.add('dark');
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    if (next) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  };

  const navigation = [
    { name: 'Overview', icon: <LayoutDashboard size={16} /> },
    { name: 'Inventory', icon: <Box size={16} /> },
    { name: 'Sales', icon: <ShoppingCart size={16} /> },
    { name: 'Finance', icon: <CreditCard size={16} /> },
    { name: 'Customers', icon: <Users size={16} /> },
    { name: 'Reports', icon: <BarChart3 size={16} /> },
  ];

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} isDark={isDark} toggleDark={toggleDark} />;
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#f4f4f4] dark:bg-[#161616] text-[#161616] dark:text-[#f4f4f4] font-sans transition-colors duration-300">
      {/* Header */}
      <header className="h-12 bg-[#161616] flex items-center px-4 justify-between border-b border-[#393939] dark:border-[#393939] shrink-0 text-white w-full z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Menu 
              className="cursor-pointer text-white hover:text-[#0f62fe] transition-colors shrink-0 md:hidden" 
              size={20} 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            />
            <div className="font-bold tracking-tight text-sm hidden sm:block">CARBON <span className="font-normal text-gray-400">ERP SYSTEM</span></div>
          </div>
          <div className="flex items-center max-w-md w-full bg-[#393939] border-b border-[#525252] focus-within:border-[#0f62fe] focus-within:outline-2 focus-within:outline-[#0f62fe] transition-all ml-4 rounded-sm">
            <div className="pl-3 py-1.5 text-[#c6c6c6] shrink-0">
              <Search size={14} />
            </div>
            <input 
              type="text" 
              placeholder="Search data, inventory, transactions..." 
              className="w-full bg-transparent border-none py-1.5 px-3 text-xs text-white placeholder-[#8d8d8d] focus:outline-none"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-white">
          <button onClick={toggleDark} className="p-1.5 rounded-full hover:bg-[#393939] transition-colors" title="Toggle Dark Mode">
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-[#393939] flex items-center justify-center font-semibold text-[10px]">
              AD
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-xs font-medium group-hover:text-[#0f62fe] transition-colors">Admin_Dashboard</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={`${
            isSidebarOpen ? 'w-48' : 'w-16'
          } bg-white dark:bg-[#262626] border-r border-[#e0e0e0] dark:border-[#393939] flex flex-col pt-4 shrink-0 transition-all duration-300 z-20`}
        >
          <div className="px-4 mb-6">
            <button className="w-full bg-[#0f62fe] text-white text-xs py-2 px-4 flex items-center justify-between hover:bg-[#0353e9]">
              {isSidebarOpen ? 'Create New' : '+'}
              {isSidebarOpen && <span>+</span>}
            </button>
          </div>
          <nav className="space-y-1 flex-1 overflow-y-auto">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full text-left flex items-center gap-3 transition-colors duration-200 group text-xs ${
                  activeTab === item.name 
                    ? 'px-4 py-2 bg-[#e5e5e5] dark:bg-[#393939] border-l-4 border-[#0f62fe] font-semibold text-[#161616] dark:text-[#f4f4f4]' 
                    : 'px-4 py-2 hover:bg-[#f4f4f4] dark:hover:bg-[#393939] text-[#161616] dark:text-[#c6c6c6] border-l-4 border-transparent'
                }`}
              >
                <div className="shrink-0 flex items-center justify-center w-5 text-current">
                  {item.icon}
                </div>
                {isSidebarOpen && (
                  <span>{item.name}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto p-4 border-t border-[#e0e0e0] dark:border-[#393939]">
            <button className="flex items-center w-full text-xs text-gray-600 dark:text-[#8d8d8d] hover:text-black dark:hover:text-white hover:bg-[#f4f4f4] dark:hover:bg-[#393939] px-2 py-1.5 transition-colors">
              <Settings size={16} className="shrink-0" />
              {isSidebarOpen && <span className="ml-3">Settings</span>}
            </button>
            <button onClick={() => setIsLoggedIn(false)} className="flex items-center w-full mt-1 text-xs text-gray-600 dark:text-[#8d8d8d] hover:text-[#fa4d56] hover:bg-[#f4f4f4] dark:hover:bg-[#393939] px-2 py-1.5 transition-colors">
              <LogOut size={16} className="shrink-0" />
              {isSidebarOpen && <span className="ml-3">Log out</span>}
            </button>
          </div>
        </aside>

        {/* Main Content Areas */}
        <main className="flex-1 p-6 flex flex-col gap-6 overflow-auto">
          {/* Top Section: Breadcrumb & Title */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 shrink-0">
            <div>
              <div className="text-[11px] text-[#525252] dark:text-[#8d8d8d] mb-1">ERP / Analytics / {activeTab}</div>
              <h1 className="text-2xl font-light">{activeTab}</h1>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-[#e0e0e0] dark:border-[#525252] bg-white dark:bg-[#262626] text-xs hover:bg-[#f4f4f4] dark:hover:bg-[#393939] transition-colors">Filter Date</button>
              <button className="px-4 py-2 bg-[#393939] dark:bg-[#525252] text-white text-xs hover:bg-[#474747] dark:hover:bg-[#6f6f6f] transition-colors">Customize</button>
            </div>
          </div>

          {/* Dynamic Content Based on Tab */}
          {activeTab === 'Overview' && <OverviewContent isDark={isDark} />}
          {activeTab === 'Inventory' && <InventoryContent isDark={isDark} />}
          {activeTab === 'Sales' && <SalesContent isDark={isDark} />}
          {activeTab === 'Finance' && <FinanceContent isDark={isDark} />}
          {(activeTab !== 'Overview' && activeTab !== 'Inventory' && activeTab !== 'Sales' && activeTab !== 'Finance') && (
            <div className="flex flex-1 items-center justify-center border border-[#e0e0e0] dark:border-[#393939] bg-white dark:bg-[#262626] text-[#525252] dark:text-[#8d8d8d] text-sm">
              Module under construction
            </div>
          )}
        </main>
      </div>

      {/* Footer Status Bar */}
      <footer className="h-6 bg-[#f4f4f4] dark:bg-[#161616] border-t border-[#e0e0e0] dark:border-[#393939] flex items-center px-4 justify-between text-[10px] text-[#525252] dark:text-[#8d8d8d] shrink-0 z-10 w-full relative transition-colors duration-300">
        <div className="flex gap-4">
          <span>Status: <span className="text-green-600 dark:text-[#24a148] font-medium">Systems Operational</span></span>
          <span>User: Admin_Dashboard</span>
        </div>
        <div>Last sync: Just now</div>
      </footer>
    </div>
  );
}

// --- Login Screen ---
function LoginScreen({ onLogin, isDark, toggleDark }: { onLogin: () => void, isDark: boolean, toggleDark: () => void }) {
  return (
    <div className="flex min-h-screen bg-[#f4f4f4] dark:bg-[#161616] text-[#161616] dark:text-[#f4f4f4] transition-colors duration-300 font-sans">
       {/* Left side: Branding */}
       <div className="hidden lg:flex w-1/2 bg-[#161616] flex-col justify-between p-12 text-white relative overflow-hidden shrink-0">
          <div className="z-10 relative">
             <div className="font-bold tracking-tight text-xl mb-4">CARBON <span className="font-normal text-gray-400">ERP SYSTEM</span></div>
             <h1 className="text-5xl font-light leading-tight mt-20 max-w-lg font-jakarta">Manage your global business seamlessly.</h1>
          </div>
          <div className="z-10 relative">
             <p className="text-sm text-[#8d8d8d]">© 2026 Admin Dashboard. All rights reserved.</p>
          </div>
          {/* Decorative geometric shapes */}
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-[#0f62fe] to-[#8a3ffc] opacity-20 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-tr from-[#001141] to-[#0f62fe] opacity-30 rounded-full blur-[80px]"></div>
       </div>

       {/* Right side: Login form */}
       <div className="w-full lg:w-1/2 flex flex-col p-8 sm:p-12 md:p-24 justify-center relative overflow-y-auto">
          <button onClick={toggleDark} className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e0e0e0] dark:hover:bg-[#393939] transition-colors">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="max-w-md w-full mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="lg:hidden font-bold tracking-tight text-xl mb-12">CARBON <span className="font-normal text-gray-500">ERP</span></div>
             
             <h2 className="text-3xl font-light mb-2 font-jakarta">Log in</h2>
             <p className="text-sm text-[#525252] dark:text-[#8d8d8d] mb-8">Don&apos;t have an account? <a href="#" className="text-[#0f62fe] dark:text-[#78a9ff] hover:underline">Request access</a></p>

             <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-5">
                <div className="space-y-2">
                   <label className="text-xs font-semibold">Email</label>
                   <input type="email" required placeholder="admin@carbon-erp.com" className="w-full bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#525252] px-4 py-3 text-sm focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] transition-all" />
                </div>
                <div className="space-y-2">
                   <div className="flex justify-between items-center">
                     <label className="text-xs font-semibold">Password</label>
                   </div>
                   <input type="password" required placeholder="••••••••" className="w-full bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#525252] px-4 py-3 text-sm focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] transition-all" />
                </div>

                <div className="flex items-center justify-between mt-2 mb-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 border-[#e0e0e0] dark:border-[#525252] rounded-sm text-[#0f62fe] focus:ring-[#0f62fe] dark:bg-[#262626] accent-[#0f62fe]" />
                    <span className="text-xs text-[#525252] dark:text-[#c6c6c6] group-hover:text-[#161616] dark:group-hover:text-[#f4f4f4] transition-colors">Remember ID</span>
                  </label>
                  <a href="#" className="text-xs text-[#0f62fe] dark:text-[#78a9ff] hover:underline">Forgot password?</a>
                </div>
                
                <button type="submit" className="w-full bg-[#0f62fe] hover:bg-[#0353e9] text-white py-3 text-sm transition-colors flex justify-between items-center px-4">
                   <span>Continue</span>
                   <span>&rarr;</span>
                </button>
                
                <div className="relative flex items-center py-5">
                   <div className="flex-grow border-t border-[#e0e0e0] dark:border-[#525252]"></div>
                   <span className="flex-shrink-0 mx-4 text-xs text-[#525252] dark:text-[#8d8d8d]">Alternative logins</span>
                   <div className="flex-grow border-t border-[#e0e0e0] dark:border-[#525252]"></div>
                </div>
                
                <button type="button" className="w-full bg-[#161616] dark:bg-[#393939] hover:bg-[#393939] dark:hover:bg-[#525252] text-white py-3 text-sm transition-colors flex justify-between items-center px-4">
                   <span>Log in with IBMid</span>
                   <span>&rarr;</span>
                </button>
             </form>
          </div>
       </div>
    </div>
  );
}

// --- Content Components ---

function OverviewContent({ isDark }: { isDark: boolean }) {
  const chartStroke = isDark ? '#393939' : '#e0e0e0';
  const tickFill = isDark ? '#8d8d8d' : '#525252';
  const tooltipBg = isDark ? '#161616' : '#ffffff';
  const tooltipColor = isDark ? '#f4f4f4' : '#161616';

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#e0e0e0] dark:bg-[#393939] border border-[#e0e0e0] dark:border-[#393939]">
        {financeSummary.map((item) => (
          <div key={item.title} className="bg-white dark:bg-[#262626] p-4 group hover:bg-[#f4f4f4] dark:hover:bg-[#393939] transition-colors">
            <h3 className="text-xs text-[#525252] dark:text-[#c6c6c6] mb-2">{item.title}</h3>
            <div className="text-2xl font-light font-jakarta">{item.value}</div>
            <div className={`text-[10px] mt-2 font-bold ${item.isPositive ? 'text-green-600 dark:text-[#24a148]' : 'text-red-600 dark:text-[#fa4d56]'}`}>
              {item.trend} vs last month
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Chart Area */}
        <div className="lg:col-span-2 bg-white dark:bg-[#262626] p-4 border border-[#e0e0e0] dark:border-[#393939] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm font-semibold">Revenue vs Profit (YTD)</div>
            <div className="text-[10px] text-[#525252] dark:text-[#8d8d8d]">Unit: USD ($)</div>
          </div>
          <div className="flex-1 h-80 min-h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} vertical={false} />
                <XAxis dataKey="name" stroke={tickFill} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke={tickFill} fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: chartStroke, color: tooltipColor, fontSize: '12px' }}
                  itemStyle={{ color: tooltipColor }}
                  cursor={{ fill: isDark ? '#393939' : '#f4f4f4' }}
                />
                <Legend iconType="square" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="revenue" fill="#0f62fe" name="Revenue" />
                <Bar dataKey="profit" fill="#8a3ffc" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts / Small List */}
        <div className="bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#393939] flex flex-col max-h-[26rem] h-full">
          <div className="p-4 border-b border-[#e0e0e0] dark:border-[#393939] flex justify-between items-center bg-white dark:bg-[#262626] sticky top-0">
            <div className="text-sm font-semibold">Priority Alerts</div>
          </div>
          <div className="divide-y divide-[#e0e0e0] dark:divide-[#393939] overflow-y-auto flex-1">
            {inventoryData.filter(i => i.stock < 15).map(item => (
              <div key={item.id} className="p-4 flex gap-3 items-start hover:bg-[#f4f4f4] dark:hover:bg-[#393939] transition-colors cursor-pointer group">
                <div className={`w-2 h-10 shrink-0 ${item.stock === 0 ? 'bg-red-500' : 'bg-orange-400'}`}></div>
                <div>
                  <div className="text-xs font-bold text-[#161616] dark:text-[#f4f4f4] group-hover:text-[#0f62fe] dark:group-hover:text-[#78a9ff] transition-colors">
                    {item.stock === 0 ? 'Stock Out' : 'Low Stock'}
                  </div>
                  <div className="text-[11px] text-[#525252] dark:text-[#c6c6c6]">
                    {item.name} ({item.id}) is {item.stock === 0 ? 'out of stock' : `at ${item.stock} units left`}.
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-auto p-3 text-xs text-[#0f62fe] dark:text-[#78a9ff] hover:bg-[#f4f4f4] dark:hover:bg-[#393939] text-left border-t border-[#e0e0e0] dark:border-[#393939] transition-colors">
            View all notifications &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

function InventoryContent({ isDark }: { isDark: boolean }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-2 w-full sm:w-auto">
          <input type="text" placeholder="Filter by name..." className="bg-white dark:bg-[#262626] dark:text-white border border-[#e0e0e0] dark:border-[#525252] px-4 py-2 text-xs focus:border-[#0f62fe] focus:outline-none w-full sm:w-64 transition-colors" />
          <button className="bg-[#393939] dark:bg-[#525252] hover:bg-[#474747] dark:hover:bg-[#6f6f6f] text-white px-4 py-2 text-xs transition-colors">Filter</button>
        </div>
        <button className="bg-[#0f62fe] hover:bg-[#0353e9] text-white px-4 py-2 text-xs transition-colors flex items-center gap-2 whitespace-nowrap">
          <span className="text-base leading-none">+</span> Add Product
        </button>
      </div>

      <div className="bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#393939] shrink-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f4f4f4] dark:bg-[#393939] border-b border-[#e0e0e0] dark:border-[#525252]">
              <tr>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Item ID</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Product Name</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Category</th>
                <th className="px-4 py-3 font-semibold text-right dark:text-[#f4f4f4]">Price</th>
                <th className="px-4 py-3 font-semibold text-right dark:text-[#f4f4f4]">Stock</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Status</th>
                <th className="px-4 py-3 font-semibold text-right dark:text-[#f4f4f4]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e0e0] dark:divide-[#393939]">
              {inventoryData.map((item) => (
                <tr key={item.id} className="hover:bg-[#e5e5e5] dark:hover:bg-[#393939] transition-colors cursor-default">
                  <td className="px-4 py-3 text-[#161616] dark:text-[#c6c6c6]">#{item.id.replace('INV-', '')}</td>
                  <td className="px-4 py-3 font-medium text-[#161616] dark:text-white">{item.name}</td>
                  <td className="px-4 py-3 text-[#525252] dark:text-[#c6c6c6]">{item.category}</td>
                  <td className="px-4 py-3 text-right">${item.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right">{item.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                      item.status === 'In Stock' ? 'bg-green-100 text-green-700 dark:bg-[#161616] dark:text-[#24a148] dark:border dark:border-[#24a148]' : 
                      item.status === 'Low Stock' ? 'bg-orange-100 text-orange-700 dark:bg-[#161616] dark:text-[#f1c21b] dark:border dark:border-[#f1c21b]' : 'bg-red-100 text-red-700 dark:bg-[#161616] dark:text-[#fa4d56] dark:border dark:border-[#fa4d56]'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-[#0f62fe] dark:text-[#78a9ff] hover:underline transition-colors text-xs cursor-pointer">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SalesContent({ isDark }: { isDark: boolean }) {
  const chartStroke = isDark ? '#393939' : '#e0e0e0';
  const tickFill = isDark ? '#8d8d8d' : '#525252';
  const tooltipBg = isDark ? '#161616' : '#ffffff';
  const tooltipColor = isDark ? '#f4f4f4' : '#161616';

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#393939] flex flex-col">
        <div className="p-4 border-b border-[#e0e0e0] dark:border-[#393939] flex justify-between items-center bg-white dark:bg-[#262626]">
          <div className="text-sm font-semibold">Sales Performance Breakdown</div>
          <select className="bg-white dark:bg-[#161616] border border-[#e0e0e0] dark:border-[#525252] text-xs px-3 py-1.5 focus:outline-none focus:border-[#0f62fe] text-[#161616] dark:text-[#f4f4f4] transition-colors cursor-pointer hover:bg-[#f4f4f4] dark:hover:bg-[#393939]">
            <option>Last 12 Months</option>
            <option>Year to Date</option>
            <option>Last Quarter</option>
          </select>
        </div>
        <div className="p-6 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} vertical={false} />
              <XAxis dataKey="name" stroke={tickFill} fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke={tickFill} fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: chartStroke, color: tooltipColor, fontSize: '12px' }}
                itemStyle={{ color: tooltipColor }}
              />
              <Legend iconType="square" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="revenue" stroke="#0f62fe" strokeWidth={2} dot={{ fill: tooltipBg, strokeWidth: 2 }} activeDot={{ r: 6, fill: '#0f62fe' }} name="Revenue" />
              <Line type="monotone" dataKey="profit" stroke="#24a148" strokeWidth={2} dot={{ fill: tooltipBg, strokeWidth: 2 }} activeDot={{ r: 6, fill: '#24a148' }} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function FinanceContent({ isDark }: { isDark: boolean }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[#e0e0e0] dark:bg-[#393939] border border-[#e0e0e0] dark:border-[#393939] mb-6">
        <div className="bg-white dark:bg-[#262626] p-6 border-l-4 border-[#0f62fe]">
          <div className="text-xs text-[#525252] dark:text-[#c6c6c6] mb-2 uppercase tracking-wider">Available Balance</div>
          <div className="text-3xl font-jakarta font-light">$124,500.00</div>
        </div>
        <div className="bg-white dark:bg-[#262626] p-6 border-l-4 border-[#24a148]">
          <div className="text-xs text-[#525252] dark:text-[#c6c6c6] mb-2 uppercase tracking-wider">Monthly Inflow</div>
          <div className="text-3xl font-jakarta font-light">$45,200.00</div>
        </div>
        <div className="bg-white dark:bg-[#262626] p-6 border-l-4 border-[#fa4d56]">
          <div className="text-xs text-[#525252] dark:text-[#c6c6c6] mb-2 uppercase tracking-wider">Total Outstanding</div>
          <div className="text-3xl font-jakarta font-light">$18,340.00</div>
        </div>
      </div>

      <div className="flex justify-between items-end mt-8 mb-4">
        <h3 className="text-xl font-light">Recent Transactions</h3>
        <button className="text-xs text-[#0f62fe] dark:text-[#78a9ff] hover:underline transition-colors">View All &rarr;</button>
      </div>
      
      <div className="bg-white dark:bg-[#262626] border border-[#e0e0e0] dark:border-[#393939] shrink-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#f4f4f4] dark:bg-[#393939] border-b border-[#e0e0e0] dark:border-[#525252]">
              <tr>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Date</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Transaction ID</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Description</th>
                <th className="px-4 py-3 font-semibold text-right dark:text-[#f4f4f4]">Amount</th>
                <th className="px-4 py-3 font-semibold dark:text-[#f4f4f4]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0e0e0] dark:divide-[#393939]">
              {recentTransactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-[#e5e5e5] dark:hover:bg-[#393939] transition-colors cursor-default">
                  <td className="px-4 py-3 whitespace-nowrap text-[#525252] dark:text-[#c6c6c6]">{trx.date}</td>
                  <td className="px-4 py-3 text-[#161616] dark:text-[#0f62fe]">#{trx.id.replace('TRX-', '')}</td>
                  <td className="px-4 py-3 font-medium">{trx.description}</td>
                  <td className={`px-4 py-3 font-medium text-right ${trx.amount > 0 ? 'text-green-700 dark:text-[#24a148]' : 'text-[#161616] dark:text-white'}`}>
                    {trx.amount > 0 ? '+' : ''}{trx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </td>
                  <td className="px-4 py-3">
                     <span className={`px-2 py-0.5 text-[10px] uppercase font-bold ${
                        trx.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-[#161616] dark:text-[#24a148] dark:border dark:border-[#24a148]' : 'bg-orange-100 text-orange-700 dark:bg-[#161616] dark:text-[#f1c21b] dark:border dark:border-[#f1c21b]'
                     }`}>
                      {trx.status}
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
