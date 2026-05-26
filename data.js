// ============================================
//  FREELANCER HUB — SHARED DATA STORE
//  All data persists in localStorage
// ============================================

const DB = {
  // ---- PROJECTS ----
  getProjects() {
    const d = localStorage.getItem('fh_projects');
    return d ? JSON.parse(d) : [
      { id: 1, name: 'E-commerce Platform', client: 'TechNova Solutions', status: 'In Progress', progress: 65, due: '2024-05-28', priority: 'High', budget: 120000 },
      { id: 2, name: 'LMS Website', client: 'Global Education Hub', status: 'Testing', progress: 80, due: '2024-06-05', priority: 'High', budget: 80000 },
      { id: 3, name: 'Portfolio Website', client: 'DesignCraft Studio', status: 'In Progress', progress: 40, due: '2024-05-30', priority: 'Medium', budget: 55000 },
      { id: 4, name: 'Mobile App', client: 'HealthCare Plus', status: 'Not Started', progress: 0, due: '2024-06-15', priority: 'Medium', budget: 150000 },
      { id: 5, name: 'Admin Dashboard', client: 'Innovatech Pvt Ltd', status: 'On Hold', progress: 25, due: '2024-06-10', priority: 'Low', budget: 45000 },
      { id: 6, name: 'AI Chatbot', client: 'TechNova Solutions', status: 'Not Started', progress: 0, due: '2024-07-01', priority: 'High', budget: 200000 },
    ];
  },
  saveProjects(data) { localStorage.setItem('fh_projects', JSON.stringify(data)); },

  // ---- CLIENTS ----
  getClients() {
    const d = localStorage.getItem('fh_clients');
    return d ? JSON.parse(d) : [
      { id: 1, name: 'TechNova Solutions', contact: 'Rahul Mehta', email: 'rahul@technova.com', phone: '+91 98765 43210', city: 'Mumbai', projects: 3, totalPaid: 145000, status: 'Active' },
      { id: 2, name: 'Global Education Hub', contact: 'Priya Sharma', email: 'priya@gedhub.com', phone: '+91 87654 32109', city: 'Delhi', projects: 1, totalPaid: 50000, status: 'Active' },
      { id: 3, name: 'DesignCraft Studio', contact: 'Arjun Das', email: 'arjun@designcraft.in', phone: '+91 76543 21098', city: 'Bengaluru', projects: 2, totalPaid: 40000, status: 'Active' },
      { id: 4, name: 'HealthCare Plus', contact: 'Dr. Kavya Nair', email: 'kavya@hcplus.com', phone: '+91 65432 10987', city: 'Hyderabad', projects: 1, totalPaid: 0, status: 'New' },
      { id: 5, name: 'Innovatech Pvt Ltd', contact: 'Sanjay Gupta', email: 'sanjay@innovatech.co', phone: '+91 54321 09876', city: 'Pune', projects: 1, totalPaid: 20000, status: 'Active' },
    ];
  },
  saveClients(data) { localStorage.setItem('fh_clients', JSON.stringify(data)); },

  // ---- TASKS ----
  getTasks() {
    const d = localStorage.getItem('fh_tasks');
    return d ? JSON.parse(d) : [
      { id: 1, title: 'Homepage Design', project: 'E-commerce Platform', status: 'Completed', priority: 'High', due: '2024-05-20' },
      { id: 2, title: 'Payment Gateway Integration', project: 'E-commerce Platform', status: 'In Progress', priority: 'High', due: '2024-05-28' },
      { id: 3, title: 'Database Schema', project: 'LMS Website', status: 'Completed', priority: 'Medium', due: '2024-05-15' },
      { id: 4, title: 'User Authentication', project: 'LMS Website', status: 'In Review', priority: 'High', due: '2024-05-25' },
      { id: 5, title: 'UI Components', project: 'Portfolio Website', status: 'In Progress', priority: 'Medium', due: '2024-05-30' },
      { id: 6, title: 'Requirements Gathering', project: 'Mobile App', status: 'To Do', priority: 'Medium', due: '2024-06-01' },
      { id: 7, title: 'Wireframes', project: 'Mobile App', status: 'To Do', priority: 'Low', due: '2024-06-08' },
      { id: 8, title: 'Dashboard Layout', project: 'Admin Dashboard', status: 'In Progress', priority: 'Low', due: '2024-06-10' },
      { id: 9, title: 'API Documentation', project: 'E-commerce Platform', status: 'To Do', priority: 'Medium', due: '2024-05-29' },
      { id: 10, title: 'Testing Report', project: 'LMS Website', status: 'To Do', priority: 'High', due: '2024-06-05' },
    ];
  },
  saveTasks(data) { localStorage.setItem('fh_tasks', JSON.stringify(data)); },

  // ---- PAYMENTS ----
  getPayments() {
    const d = localStorage.getItem('fh_payments');
    return d ? JSON.parse(d) : [
      { id: 1, client: 'TechNova Solutions', project: 'E-commerce Platform', amount: 75000, status: 'Overdue', due: '2024-05-15', invoice: 'INV-001' },
      { id: 2, client: 'DesignCraft Studio', project: 'UI/UX Design', amount: 40000, status: 'Pending', due: '2024-05-26', invoice: 'INV-002' },
      { id: 3, client: 'Global Education Hub', project: 'LMS Platform', amount: 30000, status: 'Pending', due: '2024-05-28', invoice: 'INV-003' },
      { id: 4, client: 'TechNova Solutions', project: 'E-commerce Platform', amount: 25000, status: 'Paid', due: '2024-05-10', invoice: 'INV-004' },
      { id: 5, client: 'Innovatech Pvt Ltd', project: 'Admin Dashboard', amount: 20000, status: 'Paid', due: '2024-05-05', invoice: 'INV-005' },
      { id: 6, client: 'DesignCraft Studio', project: 'Logo Design', amount: 15000, status: 'Paid', due: '2024-04-28', invoice: 'INV-006' },
    ];
  },
  savePayments(data) { localStorage.setItem('fh_payments', JSON.stringify(data)); },

  // ---- ACTIVITIES ----
  getActivities() {
    const d = localStorage.getItem('fh_activities');
    return d ? JSON.parse(d) : [
      { id: 1, text: 'Payment of ₹25,000 received from TechNova Solutions', time: '2 hours ago', icon: '💰' },
      { id: 2, text: 'Task "Homepage Design" completed by Designer', time: '5 hours ago', icon: '✅' },
      { id: 3, text: 'New project "AI Chatbot Development" added', time: '1 day ago', icon: '🚀' },
      { id: 4, text: 'Invoice INV-003 sent to Global Education Hub', time: '1 day ago', icon: '📄' },
      { id: 5, text: 'Meeting scheduled with HealthCare Plus on 25 May', time: '2 days ago', icon: '📅' },
    ];
  },
  addActivity(text, icon='📌') {
    const acts = DB.getActivities();
    acts.unshift({ id: Date.now(), text, time: 'Just now', icon });
    if (acts.length > 20) acts.pop();
    localStorage.setItem('fh_activities', JSON.stringify(acts));
  }
};
