import { useEffect, useMemo, useState } from 'react'
import ShapeGrid from './components/ShapeGrid'

const seedUsers = [
  {
    name: 'Headmaster Rao',
    email: 'headmaster@eduleave.com',
    password: '123456',
    role: 'headmaster',
  },
  {
    name: 'Priya Lakshmi',
    email: 'teacher@eduleave.com',
    password: '123456',
    role: 'teacher',
  },
  {
    name: 'Aarav Sharma',
    email: 'student@eduleave.com',
    password: '123456',
    role: 'student',
  },
]

const dashboardData = {
  headmaster: {
    school: "St. Mary's Higher Secondary School",
    roleLabel: 'Headmaster',
    subLabel: 'Administration Portal',
    nav: [
      { id: 'overview', label: 'Overview', icon: 'grid' },
      { id: 'students', label: 'Students', icon: 'students' },
      { id: 'teachers', label: 'Teachers', icon: 'teachers' },
      { id: 'reports', label: 'Reports', icon: 'reports' },
    ],
    hero: {
      title: 'School-wide leave control',
      text: 'Track requests across all classes, manage people records, and respond to escalations from one dashboard.',
    },
    stats: [
      { value: '1,284', label: 'Students', tone: 'amber' },
      { value: '48', label: 'Teachers', tone: 'blue' },
      { value: '12', label: 'Pending approvals', tone: 'rose' },
      { value: '96%', label: 'Resolution rate', tone: 'green' },
    ],
    highlights: [
      { title: 'Class 9-A', meta: '12 leave requests this week', status: 'Review' },
      { title: 'Escalation Queue', meta: '3 cases need headmaster override', status: 'Priority' },
      { title: 'Monthly Absence Alert', meta: '4 students crossed the limit', status: 'Watch' },
    ],
    pages: {
      overview: {
        title: 'Headmaster Overview',
        subtitle: 'School-wide status for leave approvals, attendance, and administration.',
        primaryTitle: 'Priority requests',
        primaryType: 'list',
        primaryItems: [
          { 
            title: 'Rohan Mehta', 
            meta: 'Medical leave · Class 10-A · 3 days', 
            status: 'Pending',
            description: 'Medical emergency requiring surgery. Class 10-A teacher (Priya Lakshmi) has verified the medical records and recommended approval for immediate leave.'
          },
          { 
            title: 'Divya Iyer', 
            meta: 'Family leave · Class 9-B · 2 days', 
            status: 'Pending',
            description: 'Request for attending a close family funeral in Bengaluru. Urgent personal leave recommended for 2 days.'
          },
          { 
            title: 'Sports leave', 
            meta: 'District meet approval sent to admin', 
            status: 'Review',
            description: 'Athletics team permission for the inter-district track meet. Head of Sports Department is awaiting headmaster final clearance for 5 students.'
          },
        ],
        secondaryTitle: 'Attendance snapshot',
        secondaryType: 'metrics',
        secondaryItems: [
          { title: 'Class 10-A', value: '38/42', note: 'Present today' },
          { title: 'Class 10-B', value: '36/38', note: 'Present today' },
          { title: 'Class 9-A', value: '44/45', note: 'Present today' },
        ],
      },
      students: {
        title: 'Student Management',
        subtitle: 'Add, edit, and monitor enrolled students class by class.',
        primaryTitle: 'Recent students',
        primaryType: 'list',
        primaryItems: [
          { 
            title: 'Aanya Sharma', 
            meta: 'Class 10-A · Roll 1001 · Active', 
            status: 'Active',
            description: 'Top performer in Class 10-A. Consistent acadmics with 92% attendance this term. Currently participating in the school science exhibition.'
          },
          { 
            title: 'Rohan Mehta', 
            meta: 'Class 10-A · Roll 1002 · 5 leaves used', 
            status: 'Watch',
            description: 'Academic performance is steady but has frequent medical absences. Attendance needs monitoring as it has dropped to 78%.'
          },
          { 
            title: 'Divya Iyer', 
            meta: 'Class 9-B · Roll 902 · Active', 
            status: 'Active',
            description: 'New transfer student from Delhi. Showing great adaptation in Class 9-B with strong performance in Humanities.'
          },
        ],
        secondaryTitle: 'Quick controls',
        secondaryType: 'actions',
        secondaryItems: ['Add Student', 'Edit Details', 'Remove Student', 'View Profile'],
      },
      teachers: {
        title: 'Teacher Management',
        subtitle: 'Assign teachers to classes and keep academic ownership clear.',
        primaryTitle: 'Assigned teachers',
        primaryType: 'list',
        primaryItems: [
          { 
            title: 'Priya Lakshmi', 
            meta: 'Class 10-A · Mathematics', 
            status: 'Assigned',
            description: 'Senior Mathematics teacher with 8 years tenure. Class coordinator for 10-A. Currently leading the school\'s analytical geometry workshop series.'
          },
          { 
            title: 'Suresh Kumar', 
            meta: 'Class 10-B · Science', 
            status: 'Assigned',
            description: 'Experienced Science faculty specializing in Physics. Recently completed a certification in digital classroom management. Class coordinator for 10-B.'
          },
          { 
            title: 'Anitha Devi', 
            meta: 'Class 9-A · English', 
            status: 'Assigned',
            description: 'Literature specialist. Passionate about creative writing and manages the school editorial board. Class coordinator for 9-A.'
          },
        ],
        secondaryTitle: 'Quick controls',
        secondaryType: 'actions',
        secondaryItems: ['Add Teacher', 'Assign Class', 'Update Subject', 'Remove Teacher'],
      },
      reports: {
        title: 'Reports & History',
        subtitle: 'Review class-level absence trends and overall leave behavior.',
        primaryTitle: 'Report tiles',
        primaryType: 'metrics',
        primaryItems: [
          { title: 'High absence students', value: '14', note: 'This month' },
          { title: 'Average approval time', value: '4.2h', note: 'Current cycle' },
          { title: 'Most affected class', value: '9-A', note: '18 requests' },
        ],
        chartPoints: [20, 45, 28, 65, 38, 55, 48],
        secondaryTitle: 'Exports',
        secondaryType: 'actions',
        secondaryItems: ['Monthly Report', 'Class Summary', 'Attendance Export', 'Leave Archive'],
      },
    },
  },
  teacher: {
    school: "St. Mary's Higher Secondary School",
    roleLabel: 'Teacher',
    subLabel: 'Class 10-A Coordinator',
    nav: [
      { id: 'overview', label: 'Overview', icon: 'grid' },
      { id: 'requests', label: 'Requests', icon: 'requests' },
      { id: 'history', label: 'History', icon: 'history' },
    ],
    hero: {
      title: 'Class leave approvals',
      text: 'Approve, reject, or follow up on student leave requests and keep attendance aligned with approved absences.',
    },
    stats: [
      { value: '6', label: 'Pending requests', tone: 'amber' },
      { value: '31', label: 'Students', tone: 'blue' },
      { value: '91%', label: 'Approval rate', tone: 'green' },
      { value: '8-A', label: 'Assigned class', tone: 'violet' },
    ],
    highlights: [
      { title: 'Aarav Sharma', meta: 'Medical leave for Apr 8 - Apr 9', status: 'Pending' },
      { title: 'Diya Rani', meta: 'Requested more information', status: 'Review' },
      { title: 'Attendance sync', meta: '2 approved leaves updated today', status: 'Done' },
    ],
    pages: {
      overview: {
        title: 'Teacher Overview',
        subtitle: 'A quick view of requests, student attendance impact, and pending actions.',
        primaryTitle: 'Incoming requests',
        primaryType: 'list',
        primaryItems: [
          { title: 'Aarav Sharma', meta: 'Medical leave · 2 days', status: 'Pending' },
          { title: 'Diya Rani', meta: 'Family leave · clarification needed', status: 'Review' },
          { title: 'Kabir Prasad', meta: 'Personal leave with attachment', status: 'Pending' },
        ],
        secondaryTitle: 'Action tools',
        secondaryType: 'actions',
        secondaryItems: ['Approve Request', 'Reject Request', 'Ask More Info', 'Open Attendance'],
      },
      requests: {
        title: 'Pending Leave Requests',
        subtitle: 'Review each request from your class and record remarks when needed.',
        primaryTitle: 'Approval queue',
        primaryType: 'list',
        primaryItems: [
          { 
            title: 'Aarav Sharma', 
            meta: 'Medical · Apr 8 - Apr 9 · Doctor note attached', 
            status: 'Pending',
            description: 'Student has been diagnosed with viral fever. Medical certificate from Dr. Arun Mehta (Civil Hospital) is attached for your verification. Rest advised for 2 days.'
          },
          { 
            title: 'Kabir Prasad', 
            meta: 'Personal · Apr 10 · Needs quick decision', 
            status: 'Pending',
            description: 'Requested leave for attending an elder cousin\'s wedding ceremony in the family home at Raipur. Student has promised to complete pending assignments.'
          },
        ],
        secondaryTitle: 'Recommended actions',
        secondaryType: 'actions',
        secondaryItems: ['Approve with Remark', 'Reject with Remark', 'Request Document'],
      },
      history: {
        title: 'Leave History',
        subtitle: 'See approved and rejected requests from your class.',
        primaryTitle: 'Processed requests',
        primaryType: 'list',
        primaryItems: [
          { title: 'Meera Nair', meta: 'Approved · Family leave · 2 days', status: 'Approved' },
          { title: 'Karthik Raj', meta: 'Rejected · Missing details', status: 'Rejected' },
          { title: 'Sana Ali', meta: 'Approved · Medical leave', status: 'Approved' },
        ],
        secondaryTitle: 'Summary',
        secondaryType: 'metrics',
        secondaryItems: [
          { title: 'Approved', value: '18', note: 'This month' },
          { title: 'Rejected', value: '5', note: 'This month' },
          { title: 'Pending', value: '6', note: 'Still open' },
        ],
      },
    },
  },
  student: {
    school: "St. Mary's Higher Secondary School",
    roleLabel: 'Student',
    subLabel: 'Class 10-A · Roll 1002',
    nav: [
      { id: 'overview', label: 'Overview', icon: 'grid' },
      { id: 'apply', label: 'Apply Leave', icon: 'apply' },
      { id: 'history', label: 'My Requests', icon: 'history' },
    ],
    hero: {
      title: 'Personal leave portal',
      text: 'Submit leave requests, upload supporting documents, and check approval status without confusion.',
    },
    stats: [
      { value: '1', label: 'Pending request', tone: 'amber' },
      { value: '4', label: 'Approved', tone: 'green' },
      { value: '92%', label: 'Attendance', tone: 'blue' },
      { value: '2', label: 'Documents sent', tone: 'violet' },
    ],
    highlights: [
      { title: 'Medical leave', meta: 'Apr 8 - Apr 9 sent to class teacher', status: 'Pending' },
      { title: 'Family function', meta: 'Approved with teacher remark', status: 'Approved' },
      { title: 'Reminder', meta: 'Upload proof for future medical leaves', status: 'Info' },
    ],
    pages: {
      overview: {
        title: 'Student Overview',
        subtitle: 'Track your leave requests and current approval status.',
        primaryTitle: 'Recent requests',
        primaryType: 'list',
        primaryItems: [
          { title: 'Medical leave', meta: 'Apr 8 - Apr 9 · Submitted', status: 'Pending' },
          { title: 'Family function', meta: 'Mar 14 - Mar 15 · Approved', status: 'Approved' },
        ],
        secondaryTitle: 'Shortcuts',
        secondaryType: 'actions',
        secondaryItems: ['Apply New Leave', 'Upload Document', 'View Attendance'],
      },
      apply: {
        title: 'Apply for Leave',
        subtitle: 'Fill in the required details and submit to your class teacher.',
        primaryTitle: 'Leave form',
        primaryType: 'form',
        primaryItems: [],
        secondaryTitle: 'Leave rules',
        secondaryType: 'actions',
        secondaryItems: ['Medical Leave', 'Personal Leave', 'Family Leave', 'Attach Proof'],
      },
      history: {
        title: 'My Leave History',
        subtitle: 'See the status of every request you have submitted.',
        primaryTitle: 'Submitted requests',
        primaryType: 'list',
        primaryItems: [
          { title: 'Medical leave', meta: '2 days · Teacher review pending', status: 'Pending' },
          { title: 'Family function', meta: '2 days · Approved with remark', status: 'Approved' },
          { title: 'Personal leave', meta: '1 day · Rejected due to missing detail', status: 'Rejected' },
        ],
        secondaryTitle: 'Summary',
        secondaryType: 'metrics',
        secondaryItems: [
          { title: 'Total requests', value: '6', note: 'This term' },
          { title: 'Approved', value: '4', note: 'Successful' },
          { title: 'Rejected', value: '1', note: 'Needs correction' },
        ],
      },
    },
  },
}

const iconMap = {
  grid: '◫',
  students: '◉',
  teachers: '◌',
  reports: '△',
  requests: '□',
  history: '◍',
  apply: '✦',
}

const statusTone = {
  Pending: 'amber',
  Review: 'violet',
  Priority: 'rose',
  Watch: 'slate',
  Active: 'green',
  Assigned: 'blue',
  Approved: 'green',
  Rejected: 'rose',
  Done: 'green',
  Info: 'blue',
}

const emptySignUp = { name: '', email: '', password: '', role: 'student' }
const emptySignIn = { email: '', password: '' }
const emptyLeaveForm = {
  type: 'Medical',
  startDate: '2026-04-08',
  endDate: '2026-04-09',
  reason: 'Fever and doctor advised rest for two days.',
}

function App() {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('landing')
  const [mode, setMode] = useState('signin')
  const [signUpForm, setSignUpForm] = useState(emptySignUp)
  const [signInForm, setSignInForm] = useState(emptySignIn)
  const [message, setMessage] = useState('')
  const [page, setPage] = useState('overview')
  const changePage = (newPage) => {
    setPage(newPage)
    setSelectedItemIndex(0)
  }
  const [dashboardMessage, setDashboardMessage] = useState('')
  const [leaves, setLeaves] = useState([])
  const [selectedItemIndex, setSelectedItemIndex] = useState(0)
  const [leaveForm, setLeaveForm] = useState(emptyLeaveForm)
  const [allUsers, setAllUsers] = useState([])
  const [showUserModal, setShowUserModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'student', password: '' })

  const fetchUsers = async () => {
    const token = localStorage.getItem('eduleave-token')
    if (!token) return
    try {
      const resp = await fetch(`${API_URL}/api/users`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (resp.ok) {
        const data = await resp.json()
        setAllUsers(data)
      }
    } catch (err) {
      console.error('Fetch users error:', err)
    }
  }

  const fetchLeaves = async () => {
    const token = localStorage.getItem('eduleave-token')
    if (!token) return
    try {
      const resp = await fetch(`${API_URL}/api/leaves`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (resp.ok) {
        const data = await resp.json()
        setLeaves(data)
      }
    } catch (err) {
      console.error('Fetch leaves error:', err)
    }
  }

  useEffect(() => {
    if (currentUser) {
      fetchLeaves()
      if (currentUser.role === 'headmaster' || currentUser.role === 'teacher') {
        fetchUsers()
      }
    }
  }, [currentUser])

  useEffect(() => {
    const loginSession = async () => {
      const token = localStorage.getItem('eduleave-token')
      if (token) {
        try {
          const response = await fetch(`${API_URL}/api/auth/verify`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          })
          if (response.ok) {
            const data = await response.json()
            setCurrentUser(data.user)
            setView('dashboard')
            setPage('overview')
          } else {
            localStorage.removeItem('eduleave-token')
          }
        } catch (error) {
          console.error('Session verify error:', error)
          localStorage.removeItem('eduleave-token')
        }
      }
      setLoading(false)
    }
    loginSession()
  }, [])

  const roleData = useMemo(() => {
    if (!currentUser) return null
    return dashboardData[currentUser.role]
  }, [currentUser])

  const activePage = useMemo(() => {
    if (!roleData) return null
    const pageData = roleData.pages[page] || roleData.pages.overview

    if (currentUser?.role === 'student' && page === 'history') {
      return { ...pageData, primaryItems: leaves }
    }

    if (currentUser?.role === 'teacher' && page === 'requests') {
      return { ...pageData, primaryItems: leaves }
    }

    if (currentUser?.role !== 'student' && page === 'students') {
      const studentItems = allUsers
        .filter((u) => u.role === 'student')
        .map((u) => ({ title: u.name, meta: u.email, status: 'Active', description: `Student account for ${u.name}. Contact at ${u.email}.`, id: u.email }))
      return { ...pageData, primaryItems: studentItems }
    }

    if (currentUser?.role === 'headmaster' && page === 'teachers') {
      const teacherItems = allUsers
        .filter((u) => u.role === 'teacher')
        .map((u) => ({ title: u.name, meta: u.email, status: 'Active', description: `Teacher account for ${u.name}. Contact at ${u.email}.`, id: u.email }))
      return { ...pageData, primaryItems: teacherItems }
    }

    return pageData
  }, [roleData, page, currentUser, leaves, allUsers])

  const showDashboardMessage = (text) => {
    setDashboardMessage(text)
    window.clearTimeout(showDashboardMessage.timeoutId)
    showDashboardMessage.timeoutId = window.setTimeout(() => setDashboardMessage(''), 2800)
  }

  const handleSignUp = async (event) => {
    event.preventDefault()
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signUpForm),
      })

      const data = await response.json()

      if (response.ok) {
        setCurrentUser(data.user)
        localStorage.setItem('eduleave-token', data.token)
        setView('dashboard')
        setPage('overview')
        setSignUpForm(emptySignUp)
        setMessage('Account created successfully.')
      } else {
        setMessage(data.message || 'Error occurred during registration.')
      }
    } catch (error) {
      setMessage('Server connection failed. Make sure the backend is running.')
    }
  }

  const handleSignIn = async (event) => {
    event.preventDefault()
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signInForm),
      })

      const data = await response.json()

      if (response.ok) {
        setCurrentUser(data.user)
        localStorage.setItem('eduleave-token', data.token)
        setView('dashboard')
        setPage('overview')
        setSignInForm(emptySignIn)
        setMessage(`Welcome back, ${data.user.name}.`)
      } else {
        setMessage(data.message || 'Invalid credentials.')
      }
    } catch (error) {
      setMessage('Server connection failed. Make sure the backend is running.')
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('eduleave-token')
    setMode('signin')
    setPage('overview')
    setView('landing')
    setMessage('Logged out successfully.')
    setDashboardMessage('')
  }

  const handleActionClick = async (action, leadId) => {
    const actionRoutes = {
      'Add Student': 'students',
      'Edit Details': 'students',
      'Remove Student': 'students',
      'View Profile': 'students',
      'Add Teacher': 'teachers',
      'Assign Class': 'teachers',
      'Update Subject': 'teachers',
      'Remove Teacher': 'teachers',
      'Monthly Report': 'reports',
      'Class Summary': 'reports',
      'Attendance Export': 'reports',
      'Leave Archive': 'reports',
      'Apply New Leave': 'apply',
      'Upload Document': 'apply',
      'View Attendance': 'overview',
      'Review Requests': 'requests',
      'Attendance Summary': 'history',
      'Open Attendance': 'history',
    }

    if (actionRoutes[action]) {
      changePage(actionRoutes[action])
    }

    if (currentUser.role === 'teacher' && (action.includes('Approve') || action.includes('Reject') || action.includes('Ask') || action.includes('Request'))) {
      if (!leadId) {
        showDashboardMessage('Please select a request first.')
        return
      }
      await handleAction(action, leadId)
      return
    }

    if (currentUser.role === 'headmaster' || currentUser.role === 'teacher') {
      if (action === 'Add Student' || action === 'Add Teacher') {
        setEditingUser(null)
        setUserForm({ name: '', email: '', role: action === 'Add Student' ? 'student' : 'teacher', password: '123456' })
        setShowUserModal(true)
        return
      }
      
      if (action === 'Edit Details') {
        if (!leadId) return showDashboardMessage('Select a user first')
        const user = allUsers.find(u => u.email === leadId)
        if (user) {
          setEditingUser(user)
          setUserForm({ name: user.name, email: user.email, role: user.role, password: '' })
          setShowUserModal(true)
        }
        return
      }

      if (action === 'Remove Student' || action === 'Remove Teacher') {
        if (!leadId) return showDashboardMessage('Select a user first')
        if (confirm(`Remove ${leadId}?`)) {
          const token = localStorage.getItem('eduleave-token')
          const resp = await fetch(`${API_URL}/api/users/${leadId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
          })
          if (resp.ok) {
            await fetchUsers()
            showDashboardMessage('User removed')
          }
        }
        return
      }
    }

    if (currentUser.role === 'student') {
      if (action === 'Medical Leave' || action === 'Personal Leave' || action === 'Family Leave') {
        setLeaveForm((current) => ({ ...current, type: action.replace(' Leave', '') }))
        showDashboardMessage(`${action} selected in the leave form.`)
        return
      }

      if (action === 'Attach Proof') {
        showDashboardMessage('Document upload will be connected to backend next.')
        return
      }

      showDashboardMessage(`${action} opened successfully.`)
    }
  }

  const handleLeaveSubmit = async (event) => {
    event.preventDefault()
    const token = localStorage.getItem('eduleave-token')
    
    try {
      const resp = await fetch(`${API_URL}/api/leaves`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(leaveForm)
      })
      
      if (resp.ok) {
        await fetchLeaves()
        setPage('history')
        setLeaveForm(emptyLeaveForm)
        showDashboardMessage('Leave request submitted successfully.')
      }
    } catch (err) {
      showDashboardMessage('Submit failed. Check server.')
    }
  }

  const handleUserSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('eduleave-token')
    const method = editingUser ? 'PATCH' : 'POST'
    const url = editingUser ? `${API_URL}/api/users/${editingUser.email}` : `${API_URL}/api/users`
    
    try {
      const resp = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(userForm)
      })
      if (resp.ok) {
        await fetchUsers()
        setShowUserModal(false)
        showDashboardMessage(editingUser ? 'User updated' : 'User added')
      } else {
        const data = await resp.json()
        showDashboardMessage(data.message || 'Action failed')
      }
    } catch (err) {
      showDashboardMessage('Connection error')
    }
  }

  const handleAction = async (action, leadId) => {
    const token = localStorage.getItem('eduleave-token')
    let status = 'Pending'
    if (action.includes('Approve')) status = 'Approved'
    if (action.includes('Reject')) status = 'Rejected'
    
    try {
      const resp = await fetch(`${API_URL}/api/leaves/${leadId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      })
      
      if (resp.ok) {
        await fetchLeaves()
        showDashboardMessage(`${status} successfully.`)
      }
    } catch (err) {
      showDashboardMessage('Action failed.')
    }
  }

  if (!currentUser && view === 'landing') {
    return (
      <div className="landing-layout">
        <header className="landing-nav">
          <div className="landing-brand">
            <div className="brand-mark">EL</div>
            <div>
              <strong>EduLeave</strong>
              <p>School Leave Management</p>
            </div>
          </div>

          <div className="landing-nav-actions">
            <button className="ghost-button" onClick={() => setView('auth')}>
              Sign In
            </button>
            <button
              className="primary-button"
              onClick={() => {
                setMode('signup')
                setView('auth')
              }}
            >
              Get Started
            </button>
          </div>
        </header>

        <section className="landing-hero-cinematic">
          <div className="landing-copy">
            <span className="brand-badge">Premium Education Workflow</span>
            <h1>Management that feels clean, fast, and modern.</h1>
            <p>
              Built for headmasters, teachers, and students with a unified portal, 
              real-time tracking, and a polished professional experience.
            </p>

            <div className="landing-actions">
              <button
                className="primary-button"
                onClick={() => {
                  setMode('signin')
                  setView('auth')
                }}
              >
                Login
              </button>
              <button
                className="ghost-button"
                onClick={() => {
                  setMode('signup')
                  setView('auth')
                }}
              >
                Register
              </button>
            </div>
          </div>

          <div className="landing-visual-centered">
            <div style={{ width: '1080px', height: '1080px', position: 'relative' }} className="shape-grid-frame-cinematic">
              <ShapeGrid
                speed={0.5}
                squareSize={40}
                direction="diagonal"
                borderColor="#271E37"
                hoverFillColor="#222222"
                shape="square"
                hoverTrailAmount={0}
              />
            </div>
          </div>
        </section>

        <section className="landing-features">
          <article className="landing-feature-card">
            <strong>Role-based access</strong>
            <p>Each user sees only the dashboard meant for their role: Headmaster, Teacher, or Student.</p>
          </article>
          <article className="landing-feature-card">
            <strong>Leave Lifecycle</strong>
            <p>From submission to final approval, every stage stays visible, transparent, and simple.</p>
          </article>
          <article className="landing-feature-card">
            <strong>Mobile-First Focus</strong>
            <p>Works perfectly on any device, providing an app-like experience for students and staff on the go.</p>
          </article>
        </section>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="auth-bg">
        <div className="auth-container">
          <div className="message-banner">Authenticating...</div>
        </div>
      </div>
    )
  }

  if (!currentUser || !roleData || !activePage) {
    return (
      <div className="auth-bg">
        <div className="auth-visual">
          <div className="auth-blob"></div>
          <div className="auth-blob auth-blob-2"></div>
        </div>
        <ShapeGrid
            speed={0.4}
            squareSize={50}
            direction="diagonal"
            borderColor="rgba(255, 255, 255, 0.05)"
            hoverFillColor="rgba(255, 130, 93, 0.1)"
            shape="square"
            hoverTrailAmount={0}
          />

        <div className="auth-container">
          <button className="back-link" onClick={() => setView('landing')}>
            ← Back to home
          </button>

          <section className="auth-panel">
            <div className="auth-header">
              <div className="brand-mark">EL</div>
              <h2>{mode === 'signin' ? 'Welcome back' : 'Create account'}</h2>
              <p>
                {mode === 'signin'
                  ? 'Access your unified education portal.'
                  : 'Start your journey with EduLeave today.'}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                className={mode === 'signin' ? 'auth-tab active' : 'auth-tab'}
                onClick={() => setMode('signin')}
              >
                Sign In
              </button>
              <button
                className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
                onClick={() => setMode('signup')}
              >
                Sign Up
              </button>
            </div>

            {message ? <div className="message-banner">{message}</div> : null}

            {mode === 'signin' ? (
              <form className="auth-form" onSubmit={handleSignIn}>
                <label className="full-span">
                  Email
                  <input
                    type="email"
                    placeholder="name@school.com"
                    value={signInForm.email}
                    onChange={(event) =>
                      setSignInForm((current) => ({ ...current, email: event.target.value }))
                    }
                    required
                  />
                </label>

                <label className="full-span">
                  Password
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={signInForm.password}
                    onChange={(event) =>
                      setSignInForm((current) => ({ ...current, password: event.target.value }))
                    }
                    required
                  />
                </label>

                <button type="submit" className="primary-button full-span">
                  Enter Dashboard
                </button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleSignUp}>
                <label className="full-span">
                  Full name
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={signUpForm.name}
                    onChange={(event) =>
                      setSignUpForm((current) => ({ ...current, name: event.target.value }))
                    }
                    required
                  />
                </label>

                <label className="full-span">
                  Role
                  <select
                    value={signUpForm.role}
                    onChange={(event) =>
                      setSignUpForm((current) => ({ ...current, role: event.target.value }))
                    }
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="headmaster">Headmaster</option>
                  </select>
                </label>

                <label className="full-span">
                  Email
                  <input
                    type="email"
                    placeholder="name@school.com"
                    value={signUpForm.email}
                    onChange={(event) =>
                      setSignUpForm((current) => ({ ...current, email: event.target.value }))
                    }
                    required
                  />
                </label>

                <label className="full-span">
                  Password
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={signUpForm.password}
                    onChange={(event) =>
                      setSignUpForm((current) => ({ ...current, password: event.target.value }))
                    }
                    required
                  />
                </label>

                <button type="submit" className="primary-button full-span">
                  Create Account
                </button>
              </form>
            )}

            <div className="auth-footer">
              <p>Demo Admin: `headmaster@eduleave.com` / `123456`</p>
            </div>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className={`dashboard-layout role-${currentUser.role}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">EL</div>
          <div>
            <strong>EduLeave</strong>
            <p>{roleData.subLabel}</p>
          </div>
        </div>

        <div className="sidebar-section">
          <span className="section-label">Menu</span>
          {roleData.nav.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? 'nav-item active' : 'nav-item'}
              onClick={() => setPage(item.id)}
            >
              <span className="nav-icon">{iconMap[item.icon]}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">{currentUser.name.slice(0, 1)}</div>
          <div>
            <strong>{currentUser.name}</strong>
            <p>{roleData.subLabel}</p>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div className="topbar-brand">
            <div className="mobile-role-pill">{roleData.roleLabel}</div>
            <h2>{roleData.school}</h2>
            <p className="topbar-label">{roleData.subLabel}</p>
          </div>
          <div className="topbar-actions">
            <button className="primary-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        <div className="dashboard-content-inner">
        {dashboardMessage ? <div className="message-banner">{dashboardMessage}</div> : null}

        <section className="hero-band">
          <div className="hero-copy">
            <p className="eyebrow">Dashboard</p>
            <h1>{activePage.title}</h1>
            <p>{activePage.subtitle}</p>
          </div>

          <div className="hero-side-card">
            <span className="hero-chip">{roleData.roleLabel}</span>
            <h3>{roleData.hero.title}</h3>
            <p>{roleData.hero.text}</p>
            <div className="hero-mini-stats">
              <div>
                <strong>{roleData.stats[0].value}</strong>
                <span>{roleData.stats[0].label}</span>
              </div>
              <div>
                <strong>{roleData.stats[1].value}</strong>
                <span>{roleData.stats[1].label}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-row">
          {roleData.stats.map((item) => (
            <article key={item.label} className={`stat-card tone-${item.tone}`}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel large-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Main Panel</p>
                <h3>{activePage.primaryTitle}</h3>
              </div>
            </div>

            {activePage.primaryType === 'form' ? (
              <form className="leave-form" onSubmit={handleLeaveSubmit}>
                <label>
                  Leave type
                  <select
                    value={leaveForm.type}
                    onChange={(event) =>
                      setLeaveForm((current) => ({ ...current, type: event.target.value }))
                    }
                  >
                    <option>Medical</option>
                    <option>Personal</option>
                    <option>Family</option>
                  </select>
                </label>
                <label>
                  Start date
                  <input
                    type="date"
                    value={leaveForm.startDate}
                    onChange={(event) =>
                      setLeaveForm((current) => ({ ...current, startDate: event.target.value }))
                    }
                  />
                </label>
                <label>
                  End date
                  <input
                    type="date"
                    value={leaveForm.endDate}
                    onChange={(event) =>
                      setLeaveForm((current) => ({ ...current, endDate: event.target.value }))
                    }
                  />
                </label>
                <label className="full-span">
                  Reason
                  <textarea
                    rows="5"
                    value={leaveForm.reason}
                    onChange={(event) =>
                      setLeaveForm((current) => ({ ...current, reason: event.target.value }))
                    }
                  />
                </label>
                <label className="full-span">
                  Supporting document
                  <div className="upload-box">Upload prescription or supporting proof</div>
                </label>
                <button type="submit" className="primary-button full-span">
                  Submit Leave Request
                </button>
              </form>
            ) : activePage.primaryType === 'metrics' ? (
              <div className="metrics-grid-view">
                <div className="mini-metrics">
                  {activePage.primaryItems.map((item) => (
                    <article key={item.title} className="mini-metric-card">
                      <span>{item.title}</span>
                      <strong>{item.value}</strong>
                      <p>{item.note}</p>
                    </article>
                  ))}
                </div>
                
                {activePage.chartPoints && (
                  <div className="analytics-section">
                    <div className="chart-header">
                      <h4>Weekly Leave Distribution</h4>
                      <p>Visual analysis of school-wide attendance trends.</p>
                    </div>
                    <div className="chart-frame">
                      <svg width="100%" height="200" viewBox="0 0 700 200" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff825d" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#ff825d" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d={`M ${activePage.chartPoints.map((p, i) => `${i * 100},${200 - (p * 2)}`).join(' L ')}`}
                          fill="transparent"
                          stroke="#ff825d"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={`M 0,200 L ${activePage.chartPoints.map((p, i) => `${i * 100},${200 - (p * 2)}`).join(' L ')} L 600,200 Z`}
                          fill="url(#chartGradient)"
                        />
                        {activePage.chartPoints.map((p, i) => (
                          <circle
                            key={i}
                            cx={i * 100}
                            cy={200 - (p * 2)}
                            r="6"
                            fill="#14161f"
                            stroke="#ff825d"
                            strokeWidth="3"
                          />
                        ))}
                      </svg>
                      <div className="chart-labels">
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                        <span>Sun</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="list-stack">
                {(page === 'history' || page === 'requests' || (currentUser?.role === 'headmaster' && page === 'overview')) ? (
                  <>
                    {leaves.map((item, idx) => (
                      <div
                        key={idx}
                        className={selectedItemIndex === idx ? 'list-card selected' : 'list-card'}
                        onClick={() => setSelectedItemIndex(idx)}
                      >
                        <div className="list-info">
                          <strong>{item.studentName || item.type}</strong>
                          <p>{item.startDate} to {item.endDate}</p>
                        </div>
                        <div className={`status-pill ${statusTone[item.status]}`}>{item.status}</div>
                      </div>
                    ))}
                    
                    {leaves[selectedItemIndex] && (
                      <div className="detail-panel">
                        <div className="detail-head">
                          <span className="detail-tag">Leave Detail</span>
                          <h4>Reason</h4>
                        </div>
                        <div className="detail-body">
                          <p>{leaves[selectedItemIndex].description}</p>
                          {currentUser.role !== 'student' && leaves[selectedItemIndex].status === 'Pending' && (
                            <div className="detail-actions">
                              <button className="approve-btn" onClick={() => handleAction('Approve', leaves[selectedItemIndex].id)}>Approve</button>
                              <button className="reject-btn" onClick={() => handleAction('Reject', leaves[selectedItemIndex].id)}>Reject</button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {activePage.primaryItems.map((item, idx) => (
                      <article
                        key={item.title}
                        className={selectedItemIndex === idx ? 'list-card selected' : 'list-card'}
                        style={{ animationDelay: `${idx * 0.1}s` }}
                        onClick={() => setSelectedItemIndex(idx)}
                      >
                        <div className="list-info">
                          <strong>{item.title}</strong>
                          <p>{item.meta}</p>
                        </div>
                        <div className={`status-pill ${statusTone[item.status]}`}>{item.status}</div>
                      </article>
                    ))}
                    
                    {activePage.primaryItems[selectedItemIndex]?.description && (
                      <div className="detail-panel">
                        <div className="detail-head">
                          <span className="detail-tag">
                            {page === 'students' ? 'Student Bio' : 'Teacher Profile'}
                          </span>
                          <h4>Profile Details</h4>
                        </div>
                        <div className="detail-body">
                          <p>{activePage.primaryItems[selectedItemIndex].description}</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </article>

          <article className="panel side-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Support Panel</p>
                <h3>{activePage.secondaryTitle}</h3>
              </div>
            </div>

            {activePage.secondaryType === 'metrics' ? (
              <div className="mini-metrics">
                {activePage.secondaryItems.map((item) => (
                  <article key={item.title} className="mini-metric-card">
                    <span>{item.title}</span>
                    <strong>{item.value}</strong>
                    <p>{item.note}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="action-grid">
                {activePage.secondaryItems.map((item) => (
                  <button
                    key={item}
                    className="action-button"
                    onClick={() => handleActionClick(item, activePage.primaryItems?.[selectedItemIndex]?.id)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </article>
        </section>

        <section className="panel highlights-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Live Updates</p>
              <h3>Role-specific highlights</h3>
            </div>
          </div>

          <div className="highlight-grid">
            {roleData.highlights.map((item, idx) => (
              <article 
                key={item.title} 
                className="highlight-card"
                style={{ animationDelay: `${(idx + activePage.primaryItems.length) * 0.1}s` }}
              >
                <strong>{item.title}</strong>
                <p>{item.meta}</p>
                <span className={`status-pill ${statusTone[item.status] || 'slate'}`}>
                  {item.status}
                </span>
              </article>
            ))}
          </div>
        </section>
        </div>
      </main>

      <nav className="mobile-nav">
        {roleData.nav.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? 'mobile-nav-item active' : 'mobile-nav-item'}
            onClick={() => changePage(item.id)}
          >
            <span className="nav-icon">{iconMap[item.icon]}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>

      {currentUser.role === 'student' && page !== 'apply' && (
        <button 
          className="fab-button"
          onClick={() => changePage('apply')}
          title="Apply for Leave"
        >
          <span className="fab-icon">✦</span>
          <span className="fab-text">Apply Leave</span>
        </button>
      )}

      {showUserModal && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{editingUser ? 'Edit Details' : `Add New ${userForm.role}`}</h3>
              <p>Fill in the information below to {editingUser ? 'update' : 'create'} the account.</p>
            </div>
            <form className="leave-form" onSubmit={handleUserSubmit}>
              <label className="full-span">
                Full Name
                <input
                  type="text"
                  required
                  placeholder="Student Name"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                />
              </label>
              <label className="full-span">
                Email Address
                <input
                  type="email"
                  required
                  placeholder="email@school.com"
                  disabled={!!editingUser}
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                />
              </label>
              {!editingUser && (
                <label className="full-span">
                  Default Password
                  <input
                    type="text"
                    placeholder="123456"
                    value={userForm.password}
                    onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                  />
                </label>
              )}
              <div className="modal-actions full-span">
                <button type="submit" className="primary-button">
                  {editingUser ? 'Save Changes' : 'Create Account'}
                </button>
                <button type="button" className="ghost-button" onClick={() => setShowUserModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
