import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import cors from 'cors'
import fs from 'fs/promises'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const USERS_FILE = path.join(__dirname, 'users.json')
const LEAVES_FILE = path.join(__dirname, 'leaves.json')
const SECRET = process.env.JWT_SECRET || 'eduleave_super_secret'
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Helper to read users
async function readUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Helper to write users
async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2))
}

// Helper to read leaves
async function readLeaves() {
  try {
    const data = await fs.readFile(LEAVES_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Helper to write leaves
async function writeLeaves(leaves) {
  await fs.writeFile(LEAVES_FILE, JSON.stringify(leaves, null, 2))
}

// Ensure DB files exist
async function initDB() {
  try {
    await fs.access(USERS_FILE)
  } catch {
    await writeUsers([])
  }
  try {
    await fs.access(LEAVES_FILE)
  } catch {
    await writeLeaves([])
  }
}
initDB()

// --- Routes ---

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body
  const users = await readUsers()

  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const newUser = { name, email, password: hashedPassword, role }
  users.push(newUser)
  await writeUsers(users)

  const token = jwt.sign({ email, role, name }, SECRET, { expiresIn: '24h' })
  res.json({ token, user: { name, email, role } })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  const users = await readUsers()
  const user = users.find((u) => u.email === email)

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = jwt.sign({ email: user.email, role: user.role, name: user.name }, SECRET, {
    expiresIn: '24h',
  })
  res.json({ token, user: { name: user.name, email: user.email, role: user.role } })
})

app.get('/api/auth/verify', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    res.json({ user: decoded })
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})
// --- User Management Routes ---

app.get('/api/users', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    if (decoded.role === 'student') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const users = await readUsers()
    // Remove passwords before sending
    const safeUsers = users.map(({ password, ...u }) => u)
    res.json(safeUsers)
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.post('/api/users', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    if (decoded.role === 'student') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const { name, email, role, password } = req.body
    const users = await readUsers()

    if (users.find((u) => u.email === email)) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password || '123456', 10)
    const newUser = { name, email, password: hashedPassword, role }
    users.push(newUser)
    await writeUsers(users)

    res.status(201).json({ name, email, role })
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.patch('/api/users/:email', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    if (decoded.role === 'student') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const { email } = req.params
    const { name, role } = req.body
    const users = await readUsers()
    const index = users.findIndex((u) => u.email === email)

    if (index === -1) {
      return res.status(404).json({ message: 'User not found' })
    }

    users[index] = { ...users[index], name: name || users[index].name, role: role || users[index].role }
    await writeUsers(users)

    const { password, ...safeUser } = users[index]
    res.json(safeUser)
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.delete('/api/users/:email', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    if (decoded.role !== 'headmaster') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const { email } = req.params
    let users = await readUsers()
    
    if (!users.find(u => u.email === email)) {
      return res.status(404).json({ message: 'User not found' })
    }

    users = users.filter((u) => u.email !== email)
    await writeUsers(users)

    res.json({ message: 'User removed successfully' })
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

// --- Leave Routes ---

app.post('/api/leaves', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    const { type, startDate, endDate, reason, description } = req.body
    const leaves = await readLeaves()
    
    const newLeave = {
      id: Date.now().toString(),
      studentEmail: decoded.email,
      studentName: decoded.name,
      type,
      startDate,
      endDate,
      reason,
      description: description || reason,
      status: 'Pending',
      createdAt: new Date().toISOString()
    }
    
    leaves.push(newLeave)
    await writeLeaves(leaves)
    res.status(201).json(newLeave)
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.get('/api/leaves', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, SECRET)
    const leaves = await readLeaves()
    
    let filteredLeaves = []
    if (decoded.role === 'student') {
      filteredLeaves = leaves.filter(l => l.studentEmail === decoded.email)
    } else {
      // Teachers and Headmasters see all for now (can add class filtering later)
      filteredLeaves = leaves
    }
    
    res.json(filteredLeaves)
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.patch('/api/leaves/:id', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })
  
  const { id } = req.params
  const { status, remarks } = req.body

  try {
    const decoded = jwt.verify(token, SECRET)
    if (decoded.role === 'student') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const leaves = await readLeaves()
    const index = leaves.findIndex(l => l.id === id)
    
    if (index === -1) {
      return res.status(404).json({ message: 'Leave not found' })
    }

    leaves[index] = { ...leaves[index], status, remarks, updatedAt: new Date().toISOString() }
    await writeLeaves(leaves)
    res.json(leaves[index])
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
