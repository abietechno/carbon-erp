export const salesData = [
  { name: 'Jan', revenue: 4000, profit: 2400 },
  { name: 'Feb', revenue: 3000, profit: 1398 },
  { name: 'Mar', revenue: 2000, profit: 9800 },
  { name: 'Apr', revenue: 2780, profit: 3908 },
  { name: 'May', revenue: 1890, profit: 4800 },
  { name: 'Jun', revenue: 2390, profit: 3800 },
  { name: 'Jul', revenue: 3490, profit: 4300 },
  { name: 'Aug', revenue: 5490, profit: 5300 },
  { name: 'Sep', revenue: 4490, profit: 4300 },
  { name: 'Oct', revenue: 6490, profit: 5300 },
  { name: 'Nov', revenue: 8490, profit: 6300 },
  { name: 'Dec', revenue: 9490, profit: 7300 },
];

export const inventoryData = [
  { id: 'INV-1001', name: 'ThinkPad T14 Gen 3', category: 'Laptops', stock: 45, status: 'In Stock', price: 1250 },
  { id: 'INV-1002', name: 'ThinkVision P27h', category: 'Monitors', stock: 12, status: 'Low Stock', price: 450 },
  { id: 'INV-1003', name: 'Logitech MX Master 3S', category: 'Accessories', stock: 120, status: 'In Stock', price: 99 },
  { id: 'INV-1004', name: 'Keychron K8 Pro', category: 'Accessories', stock: 0, status: 'Out of Stock', price: 110 },
  { id: 'INV-1005', name: 'Dell XPS 15', category: 'Laptops', stock: 8, status: 'Low Stock', price: 1850 },
  { id: 'INV-1006', name: 'Server Rack 42U', category: 'Infrastructure', stock: 3, status: 'Low Stock', price: 800 },
  { id: 'INV-1007', name: 'Cat6 Cable 1000ft', category: 'Networking', stock: 25, status: 'In Stock', price: 150 },
  { id: 'INV-1008', name: 'Cisco Catalyst 9200', category: 'Networking', stock: 5, status: 'Low Stock', price: 2100 },
];

export const financeSummary = [
  { title: 'Total Revenue', value: '$84,500.00', trend: '+12.5%', isPositive: true },
  { title: 'Total Expenses', value: '$32,140.00', trend: '-2.4%', isPositive: true },
  { title: 'Net Profit', value: '$52,360.00', trend: '+18.2%', isPositive: true },
  { title: 'Pending Invoices', value: '$12,450.00', trend: '+5.1%', isPositive: false },
];

export const recentTransactions = [
  { id: 'TRX-9012', date: '2023-11-01', description: 'Office Supplies', amount: -450.00, status: 'Completed' },
  { id: 'TRX-9013', date: '2023-11-02', description: 'Client Payment - TechCorp', amount: 15000.00, status: 'Completed' },
  { id: 'TRX-9014', date: '2023-11-05', description: 'Software Subscriptions', amount: -1250.00, status: 'Completed' },
  { id: 'TRX-9015', date: '2023-11-08', description: 'Client Payment - StartUp Inc', amount: 4500.00, status: 'Pending' },
  { id: 'TRX-9016', date: '2023-11-10', description: 'Server Maintenance', amount: -800.00, status: 'Completed' },
];
