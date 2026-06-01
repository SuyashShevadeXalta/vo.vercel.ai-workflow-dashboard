'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Workflow,
  BarChart3,
  Settings,
  Plus,
  Activity,
  Zap,
  Clock,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Mail,
  Webhook,
  Users,
  LogOut,
  User,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

type TabType = 'workflows' | 'analytics' | 'settings'

interface WorkflowItem {
  id: string
  name: string
  description: string | null
  trigger_type: string
  is_active: boolean
  executions: number
  last_run: string | null
}

interface UserProfile {
  id: string
  email: string | null
  display_name: string | null
  avatar_url: string | null
}

const triggerOptions = [
  { value: 'webhook', label: 'Webhook', icon: Webhook },
  { value: 'email', label: 'Email', icon: Mail },
  { value: 'salesforce', label: 'Salesforce', icon: Users },
]

const getTriggerIcon = (trigger: string) => {
  switch (trigger.toLowerCase()) {
    case 'webhook':
      return Webhook
    case 'email':
      return Mail
    case 'salesforce':
      return Users
    default:
      return Webhook
  }
}

const sidebarItems = [
  { id: 'workflows' as TabType, label: 'Workflows', icon: Workflow },
  { id: 'analytics' as TabType, label: 'Analytics', icon: BarChart3 },
  { id: 'settings' as TabType, label: 'Settings', icon: Settings },
]

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('workflows')
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([])
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newWorkflowName, setNewWorkflowName] = useState('')
  const [newWorkflowTrigger, setNewWorkflowTrigger] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      setIsLoading(true)
      
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/auth/login')
        return
      }

      const [profileResult, workflowsResult] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('workflows').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      ])

      if (profileResult.data) {
        setProfile(profileResult.data)
      }

      if (workflowsResult.data) {
        setWorkflows(workflowsResult.data)
      }

      setIsLoading(false)
    }

    loadData()
  }, [supabase, router])

  const toggleWorkflow = async (id: string) => {
    const workflow = workflows.find((w) => w.id === id)
    if (!workflow) return

    const newStatus = !workflow.is_active
    setWorkflows((prev) =>
      prev.map((wf) => (wf.id === id ? { ...wf, is_active: newStatus } : wf))
    )

    await supabase
      .from('workflows')
      .update({ is_active: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id)
  }

  const handleCreateWorkflow = async () => {
    if (!newWorkflowName.trim() || !newWorkflowTrigger) return

    setIsCreating(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const triggerConfig = triggerOptions.find((t) => t.value === newWorkflowTrigger)
    
    const { data, error } = await supabase
      .from('workflows')
      .insert({
        user_id: user.id,
        name: newWorkflowName,
        description: `Custom workflow triggered by ${triggerConfig?.label}`,
        trigger_type: newWorkflowTrigger,
        is_active: true,
        executions: 0,
      })
      .select()
      .single()

    if (!error && data) {
      setWorkflows((prev) => [data, ...prev])
    }

    setNewWorkflowName('')
    setNewWorkflowTrigger('')
    setIsModalOpen(false)
    setIsCreating(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="sticky top-0 flex h-screen w-64 flex-col border-r border-border/40 bg-sidebar">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Workflow className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">FlowForge</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                activeTab === item.id
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
              )}
            >
              <item.icon
                className={cn(
                  'h-5 w-5 transition-colors',
                  activeTab === item.id
                    ? 'text-sidebar-primary-foreground'
                    : 'text-muted-foreground group-hover:text-sidebar-foreground'
                )}
              />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="border-t border-sidebar-border p-4">
          <div className="mb-3 flex items-center gap-3 px-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium">{profile?.display_name || 'User'}</p>
              <p className="truncate text-xs text-muted-foreground">{profile?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut className="h-5 w-5" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border/40 bg-background/80 px-8 backdrop-blur-xl">
          <h1 className="text-xl font-semibold capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-1.5">
              <Activity className="h-4 w-4 text-green-500" />
              <span className="text-sm text-muted-foreground">All systems operational</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          {activeTab === 'workflows' && (
            <WorkflowsTab
              workflows={workflows}
              onToggle={toggleWorkflow}
              onCreateNew={() => setIsModalOpen(true)}
            />
          )}
          {activeTab === 'analytics' && <AnalyticsTab workflows={workflows} />}
          {activeTab === 'settings' && <SettingsTab profile={profile} />}
        </div>
      </main>

      {/* Create Workflow Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Create New Workflow</DialogTitle>
            <DialogDescription>
              Set up a new automation workflow to streamline your processes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Workflow Name
              </label>
              <Input
                placeholder="Enter workflow name..."
                value={newWorkflowName}
                onChange={(e) => setNewWorkflowName(e.target.value)}
                className="bg-input/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Trigger Source
              </label>
              <Select value={newWorkflowTrigger} onValueChange={setNewWorkflowTrigger}>
                <SelectTrigger className="w-full bg-input/50 border-border">
                  <SelectValue placeholder="Select a trigger..." />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {triggerOptions.map((trigger) => (
                    <SelectItem key={trigger.value} value={trigger.value}>
                      <div className="flex items-center gap-2">
                        <trigger.icon className="h-4 w-4 text-muted-foreground" />
                        {trigger.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="border-border hover:bg-secondary"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateWorkflow}
              disabled={!newWorkflowName.trim() || !newWorkflowTrigger || isCreating}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isCreating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Workflow'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

interface WorkflowsTabProps {
  workflows: WorkflowItem[]
  onToggle: (id: string) => void
  onCreateNew: () => void
}

function WorkflowsTab({ workflows, onToggle, onCreateNew }: WorkflowsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Active Automations</h2>
          <p className="text-sm text-muted-foreground">
            Manage and monitor your workflow automations
          </p>
        </div>
        <Button onClick={onCreateNew} className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Create New Workflow
        </Button>
      </div>

      {workflows.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-card/30 py-16">
          <Workflow className="mb-4 h-12 w-12 text-muted-foreground/50" />
          <h3 className="mb-2 text-lg font-medium">No workflows yet</h3>
          <p className="mb-4 text-sm text-muted-foreground">Create your first workflow to get started</p>
          <Button onClick={onCreateNew} className="bg-primary text-primary-foreground">
            <Plus className="mr-2 h-4 w-4" />
            Create Workflow
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {workflows.map((workflow) => (
            <WorkflowCard
              key={workflow.id}
              workflow={workflow}
              onToggle={() => onToggle(workflow.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface WorkflowCardProps {
  workflow: WorkflowItem
  onToggle: () => void
}

function WorkflowCard({ workflow, onToggle }: WorkflowCardProps) {
  const TriggerIcon = getTriggerIcon(workflow.trigger_type)
  
  const formatLastRun = (lastRun: string | null) => {
    if (!lastRun) return 'Never'
    const date = new Date(lastRun)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes} min ago`
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
    return `${days} day${days > 1 ? 's' : ''} ago`
  }

  return (
    <div className="group relative rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:border-border hover:bg-card">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <TriggerIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">{workflow.name}</h3>
            <span className="text-xs capitalize text-muted-foreground">{workflow.trigger_type}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-xs font-medium',
              workflow.is_active
                ? 'bg-green-500/20 text-green-400'
                : 'bg-muted text-muted-foreground'
            )}
          >
            {workflow.is_active ? 'Active' : 'Paused'}
          </span>
          <Switch
            checked={workflow.is_active}
            onCheckedChange={onToggle}
            className="data-[state=checked]:bg-primary"
          />
        </div>
      </div>

      <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
        {workflow.description || 'No description'}
      </p>

      <div className="flex items-center justify-between border-t border-border/40 pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {formatLastRun(workflow.last_run)}
        </div>
        <div className="flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-primary" />
          {workflow.executions.toLocaleString()} runs
        </div>
      </div>
    </div>
  )
}

interface AnalyticsTabProps {
  workflows: WorkflowItem[]
}

function AnalyticsTab({ workflows }: AnalyticsTabProps) {
  const totalExecutions = workflows.reduce((sum, w) => sum + w.executions, 0)
  
  const metrics = [
    {
      label: 'Total Executions',
      value: totalExecutions.toLocaleString(),
      change: '+12.5%',
      isPositive: true,
      icon: Zap,
    },
    {
      label: 'Success Rate',
      value: '99.4%',
      change: '+0.2%',
      isPositive: true,
      icon: CheckCircle2,
    },
    {
      label: 'Server Cost Saved',
      value: `$${Math.floor(totalExecutions * 0.034).toLocaleString()}`,
      change: '+$847',
      isPositive: true,
      icon: DollarSign,
    },
    {
      label: 'Avg. Execution Time',
      value: '1.2s',
      change: '-0.3s',
      isPositive: true,
      icon: Clock,
    },
  ]

  const recentExecutions = workflows.slice(0, 6).map((w) => ({
    name: w.name,
    status: w.is_active ? 'success' : 'failed',
    time: w.last_run ? new Date(w.last_run).toLocaleString() : 'Never',
    duration: `${(Math.random() * 2 + 0.5).toFixed(1)}s`,
  }))

  return (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:border-border hover:bg-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{metric.label}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <metric.icon className="h-4 w-4 text-primary" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold">{metric.value}</span>
              <span
                className={cn(
                  'flex items-center gap-1 text-sm',
                  metric.isPositive ? 'text-green-400' : 'text-red-400'
                )}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Execution Volume Chart */}
        <div className="rounded-xl border border-border/60 bg-card/50 p-6">
          <h3 className="mb-6 font-semibold">Execution Volume</h3>
          <div className="space-y-3">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const widths = [65, 85, 75, 90, 95, 45, 30]
              return (
                <div key={day} className="flex items-center gap-3">
                  <span className="w-10 text-xs text-muted-foreground">{day}</span>
                  <div className="h-4 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-all"
                      style={{ width: `${widths[i]}%` }}
                    />
                  </div>
                  <span className="w-16 text-right text-xs text-muted-foreground">
                    {Math.round(widths[i] * 150).toLocaleString()}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Executions */}
        <div className="rounded-xl border border-border/60 bg-card/50 p-6">
          <h3 className="mb-6 font-semibold">Recent Executions</h3>
          <div className="space-y-3">
            {recentExecutions.length > 0 ? recentExecutions.map((execution, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  {execution.status === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-400" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{execution.name}</p>
                    <p className="text-xs text-muted-foreground">{execution.time}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{execution.duration}</span>
              </div>
            )) : (
              <p className="text-center text-sm text-muted-foreground py-8">No recent executions</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

interface SettingsTabProps {
  profile: UserProfile | null
}

function SettingsTab({ profile }: SettingsTabProps) {
  const [displayName, setDisplayName] = useState(profile?.display_name || '')
  const [isSaving, setIsSaving] = useState(false)
  const supabase = createClient()

  const handleSaveProfile = async () => {
    if (!profile) return
    setIsSaving(true)
    
    await supabase
      .from('profiles')
      .update({ display_name: displayName, updated_at: new Date().toISOString() })
      .eq('id', profile.id)
    
    setIsSaving(false)
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h2 className="text-lg font-semibold">General Settings</h2>
        <p className="text-sm text-muted-foreground">
          Manage your account and workspace preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="rounded-xl border border-border/60 bg-card/50 p-6">
          <h3 className="mb-4 font-medium">Profile</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Display Name</label>
              <Input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="bg-input/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Email</label>
              <Input
                value={profile?.email || ''}
                disabled
                className="bg-input/50 border-border opacity-60"
              />
            </div>
            <Button 
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="bg-primary text-primary-foreground"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="rounded-xl border border-border/60 bg-card/50 p-6">
          <h3 className="mb-4 font-medium">Notifications</h3>
          <div className="space-y-4">
            {[
              { label: 'Email notifications', desc: 'Receive email alerts for workflow events' },
              { label: 'Failed execution alerts', desc: 'Get notified when a workflow fails' },
              { label: 'Weekly digest', desc: 'Receive a weekly summary of your automations' },
            ].map((setting, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{setting.label}</p>
                  <p className="text-xs text-muted-foreground">{setting.desc}</p>
                </div>
                <Switch defaultChecked={i < 2} className="data-[state=checked]:bg-primary" />
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-xl border border-destructive/50 bg-destructive/5 p-6">
          <h3 className="mb-2 font-medium text-destructive">Danger Zone</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Permanently delete your account and all associated data.
          </p>
          <Button variant="outline" className="border-destructive/50 text-destructive hover:bg-destructive/10">
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  )
}
