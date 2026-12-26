import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Plus,
  Target,
  X,
} from 'lucide-react'
import { initialGoals } from '../data/dashboardData.js'

const goalOptions = [
  'Crack Google Internship',
  'Improve DSA',
  'Become Full Stack Developer',
  'Become Open Source Contributor',
  'Custom Goal',
]

function getTodayISODate() {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

function getDaysRemaining(targetDate) {
  const [year, month, day] = targetDate.split('-').map(Number)
  const target = Date.UTC(year, month - 1, day)
  const today = new Date()
  const todayUTC = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.ceil((target - todayUTC) / 86400000)
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function ProgressBar({ value }) {
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.07]"
      role="progressbar"
      aria-label="Goal progress"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full rounded-full bg-neutral-900 dark:bg-neutral-200"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}

function DialogFrame({ title, description, onClose, children }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-[3px] dark:bg-black/65"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-dialog-title"
        aria-describedby="goal-dialog-description"
        className="relative my-auto max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] dark:border-white/[0.08] dark:bg-neutral-950 sm:p-8"
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full text-neutral-400 transition-colors hover:bg-black/[0.04] hover:text-neutral-800 dark:hover:bg-white/[0.06] dark:hover:text-white"
        >
          <X size={15} />
        </button>
        <div className="mb-6 pr-8">
          <h2
            id="goal-dialog-title"
            className="font-display text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white"
          >
            {title}
          </h2>
          <p
            id="goal-dialog-description"
            className="mt-1.5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400"
          >
            {description}
          </p>
        </div>
        {children}
      </motion.section>
    </motion.div>
  )
}

function GoalField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold text-neutral-700 dark:text-neutral-300">
        {label}
      </span>
      {children}
    </label>
  )
}

const fieldClass =
  'w-full rounded-xl border border-black/[0.09] bg-white px-3.5 py-3 text-[13px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-accent-500 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-white dark:placeholder:text-neutral-500'

function CreateGoalDialog({ onClose, onCreate }) {
  const [form, setForm] = useState({
    name: '',
    targetDate: '',
    targetOutcome: '',
    currentLevel: '',
    additionalNotes: '',
  })

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function submitGoal(event) {
    event.preventDefault()
    onCreate(form)
  }

  return (
    <DialogFrame
      title="Create a goal"
      description="Set a clear target and PrepQ will help you work toward it."
      onClose={onClose}
    >
      <form onSubmit={submitGoal} className="space-y-4">
        <GoalField label="Goal Name">
          <>
            <input
              required
              autoFocus
              name="name"
              value={form.name}
              onChange={updateField}
              list="predefined-goals"
              placeholder="Choose a goal or type your own"
              className={fieldClass}
              maxLength={100}
            />
            <datalist id="predefined-goals">
              {goalOptions.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>
          </>
        </GoalField>
        <GoalField label="Target Date">
          <input
            required
            type="date"
            name="targetDate"
            min={getTodayISODate()}
            value={form.targetDate}
            onChange={updateField}
            className={fieldClass}
          />
        </GoalField>
        <GoalField label="Target Outcome">
          <textarea
            required
            name="targetOutcome"
            value={form.targetOutcome}
            onChange={updateField}
            placeholder="What would achieving this goal look like?"
            className={`${fieldClass} min-h-20 resize-y`}
            maxLength={500}
          />
        </GoalField>
        <GoalField label="Current Level">
          <input
            required
            name="currentLevel"
            value={form.currentLevel}
            onChange={updateField}
            placeholder="Where are you starting from?"
            className={fieldClass}
            maxLength={300}
          />
        </GoalField>
        <GoalField label="Additional Notes">
          <textarea
            name="additionalNotes"
            value={form.additionalNotes}
            onChange={updateField}
            placeholder="Anything else PrepQ should know? (optional)"
            className={`${fieldClass} min-h-20 resize-y`}
            maxLength={1000}
          />
        </GoalField>
        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-black/[0.09] px-5 py-2.5 text-[13px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-50 dark:border-white/[0.1] dark:text-neutral-300 dark:hover:bg-white/[0.05]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-neutral-900 px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-neutral-700 active:scale-[0.98] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Create Goal
          </button>
        </div>
      </form>
    </DialogFrame>
  )
}

function GoalDetailsDialog({ goal, onClose }) {
  const daysRemaining = getDaysRemaining(goal.targetDate)

  return (
    <DialogFrame
      title={goal.name}
      description="Your goal details and current progress."
      onClose={onClose}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              goal.status === 'completed'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
                : 'bg-neutral-100 text-neutral-600 dark:bg-white/[0.07] dark:text-neutral-300'
            }`}
          >
            {goal.status === 'completed' ? (
              <CheckCircle2 size={12} />
            ) : (
              <CircleDashed size={12} />
            )}
            {goal.status === 'completed' ? 'Completed' : 'Active'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <CalendarDays size={13} />
            Target {formatDate(goal.targetDate)}
            {goal.status !== 'completed' && daysRemaining >= 0
              ? ` · ${daysRemaining} days remaining`
              : ''}
          </span>
        </div>

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold text-neutral-600 dark:text-neutral-300">
              Current Progress
            </h3>
            <span className="text-sm font-bold tabular-nums text-neutral-950 dark:text-white">
              {goal.progressPercent}%
            </span>
          </div>
          <ProgressBar value={goal.progressPercent} />
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-black/[0.05] bg-black/[0.015] p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Target Outcome
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {goal.targetOutcome}
            </p>
          </div>
          <div className="rounded-xl border border-black/[0.05] bg-black/[0.015] p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Current Level
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {goal.currentLevel}
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t border-black/[0.05] pt-5 dark:border-white/[0.07]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Progress Gap
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {goal.progressGap || 'Not assessed yet.'}
            </p>
          </div>
          {goal.improvementArea && (
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                Most Important Improvement Area
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-neutral-800 dark:text-neutral-200">
                {goal.improvementArea}
              </p>
            </div>
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Additional Notes
            </p>
            <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              {goal.additionalNotes || 'No additional notes.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-neutral-900 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
        >
          Done
        </button>
      </div>
    </DialogFrame>
  )
}

function GoalCard({ goal, index, onView }) {
  const daysRemaining = getDaysRemaining(goal.targetDate)

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-black/[0.05] bg-white/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-black/[0.1] hover:shadow-[0_12px_32px_rgba(0,0,0,0.04)] dark:border-white/[0.06] dark:bg-neutral-950/60 dark:hover:border-white/[0.11] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:p-7"
    >
      <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/[0.15]" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-300">
            <Target size={15} />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold leading-snug tracking-tight text-neutral-950 dark:text-white">
              {goal.name}
            </h2>
            <p className="mt-1 text-[12px] text-neutral-500 dark:text-neutral-400">
              Target outcome: {goal.targetOutcome}
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
            goal.status === 'completed'
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300'
              : 'bg-neutral-100 text-neutral-600 dark:bg-white/[0.07] dark:text-neutral-300'
          }`}
        >
          {goal.status === 'completed' ? 'Completed' : 'Active'}
        </span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[12px] font-semibold text-neutral-600 dark:text-neutral-300">
            Overall progress
          </span>
          <span className="text-[12px] font-bold tabular-nums text-neutral-900 dark:text-white">
            {goal.progressPercent}%
          </span>
        </div>
        <ProgressBar value={goal.progressPercent} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-black/[0.05] pt-4 dark:border-white/[0.06]">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-neutral-400 dark:text-neutral-500">
            Target date
          </p>
          <p className="mt-1 text-[12px] font-medium text-neutral-700 dark:text-neutral-300">
            {formatDate(goal.targetDate)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-neutral-400 dark:text-neutral-500">
            {goal.status === 'completed' ? 'Status' : 'Days remaining'}
          </p>
          <p className="mt-1 text-[12px] font-medium text-neutral-700 dark:text-neutral-300">
            {goal.status === 'completed'
              ? 'Completed'
              : daysRemaining >= 0
                ? `${daysRemaining} days`
                : 'Past target date'}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-neutral-400 dark:text-neutral-500">
            Current level
          </p>
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {goal.currentLevel}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-neutral-400 dark:text-neutral-500">
            Focus area
          </p>
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {goal.improvementArea || 'Not assessed yet'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onView(goal)}
        className="group/view mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
      >
        View Goal
        <ChevronRight
          size={13}
          className="transition-transform group-hover/view:translate-x-0.5"
        />
      </button>
    </motion.article>
  )
}

function SummaryCard({ icon: Icon, label, value, accent = false }) {
  return (
    <div className="rounded-2xl border border-black/[0.05] bg-white/70 p-4 backdrop-blur-md dark:border-white/[0.06] dark:bg-neutral-950/50 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
          {label}
        </p>
        <Icon
          size={15}
          className={accent ? 'text-accent-500' : 'text-neutral-400 dark:text-neutral-500'}
        />
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
        {value}
      </p>
    </div>
  )
}

export default function DashboardGoals() {
  const [goals, setGoals] = useState(initialGoals)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState(null)

  const activeCount = goals.filter((goal) => goal.status === 'active').length
  const completedCount = goals.filter((goal) => goal.status === 'completed').length

  function createGoal(form) {
    const newGoal = {
      id: `goal-${Date.now()}`,
      ...form,
      status: 'active',
      progressPercent: 0,
      progressGap: '',
      improvementArea: '',
    }
    setGoals((current) => [newGoal, ...current])
    setShowCreateDialog(false)
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-400 dark:text-neutral-500">
              <Target size={13} className="text-accent-500" />
              Your direction
            </p>
            <h1 className="font-display text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-neutral-950 dark:text-white sm:text-[2.6rem]">
              My Goals
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
              Define your targets. Let PrepQ help you get there.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateDialog(true)}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-700 hover:shadow-[0_6px_16px_rgba(0,0,0,0.14)] active:translate-y-0 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <Plus size={15} />
            Create Goal
          </button>
        </div>

        <section aria-label="Goal overview" className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <SummaryCard icon={Target} label="Total Goals" value={goals.length} accent />
          <SummaryCard icon={CircleDashed} label="Active Goals" value={activeCount} />
          <SummaryCard icon={Check} label="Completed Goals" value={completedCount} />
        </section>

        <section aria-labelledby="goals-list-title">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2
                id="goals-list-title"
                className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white"
              >
                Your goals
              </h2>
              <p className="mt-1 text-[12px] text-neutral-400 dark:text-neutral-500">
                A clear view of what you’re working toward.
              </p>
            </div>
          </div>
          {goals.length ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {goals.map((goal, index) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  index={index}
                  onView={setSelectedGoal}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-black/[0.1] bg-white/50 px-6 py-12 text-center dark:border-white/[0.1] dark:bg-neutral-950/30">
              <Target size={20} className="mx-auto text-accent-500" />
              <p className="mt-3 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                No goals yet
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Create a goal to get started.
              </p>
            </div>
          )}
        </section>
      </motion.div>

      <AnimatePresence>
        {showCreateDialog && (
          <CreateGoalDialog
            key="create-goal"
            onClose={() => setShowCreateDialog(false)}
            onCreate={createGoal}
          />
        )}
        {selectedGoal && (
          <GoalDetailsDialog
            key="goal-details"
            goal={selectedGoal}
            onClose={() => setSelectedGoal(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
