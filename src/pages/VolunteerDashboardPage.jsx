import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Droplets, HeartHandshake, PlayCircle } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useHealthStore } from '../hooks/useHealthStore';

export default function VolunteerDashboardPage() {
  const {
    currentUser,
    volunteerTasks,
    medicalRequests,
    acceptVolunteerTask,
    updateVolunteerTaskProgress,
    updateMedicalRequestStatus,
    navigate,
    tr,
  } = useHealthStore();

  const [volunteerName, setVolunteerName] = useState(currentUser?.name || 'Community Volunteer');
  const [noteDrafts, setNoteDrafts] = useState({});

  const pendingTasks = volunteerTasks.filter((t) => t.status === 'Pending');
  const activeTasks = volunteerTasks.filter(
    (t) => t.status === 'Accepted' || t.status === 'In Progress'
  );
  const completedTasks = volunteerTasks.filter((t) => t.status === 'Completed');

  const getNote = (taskId, fallback) =>
    noteDrafts[taskId] !== undefined ? noteDrafts[taskId] : fallback;

  return (
    <div>
      <PageHeader
        badge="Provider & Volunteer View"
        title="Volunteer & Assistance Operations Hub"
        subtitle="Accept community support tasks, update progress notes, mark tasks completed, and respond to blood/medical requests."
        actions={
          <button
            type="button"
            onClick={() => navigate('volunteer-register')}
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Update Volunteer Profile
          </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Volunteer Acting Identity Bar */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0F766E]">
            <HeartHandshake className="h-5 w-5" />
            <span>Acting Volunteer Name (used when accepting tasks):</span>
          </div>
          <input
            type="text"
            value={volunteerName}
            onChange={(e) => setVolunteerName(e.target.value)}
            className="rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-900 outline-none focus:border-[#0D9488] sm:w-64"
          />
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
            <p className="text-xs font-bold text-amber-800 uppercase">Open Requests</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-amber-900">
              {pendingTasks.length}
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
            <p className="text-xs font-bold text-[#0B5ED7] uppercase">Active In-Progress</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              {activeTasks.length}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <p className="text-xs font-bold text-emerald-800 uppercase">Completed Assistance</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-emerald-900">
              {completedTasks.length}
            </p>
          </div>
        </div>

        {/* 1. Open Tasks to Accept */}
        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {tr('Open Assistance Requests')} ({pendingTasks.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Accept any open hospital transport, medical supply, or elderly care request below.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {pendingTasks.length === 0 ? (
              <div className="md:col-span-2">
                <EmptyState
                  icon={CheckCircle2}
                  title="All open volunteer tasks have been accepted!"
                  subtitle="You can post a new community request or update active tasks below."
                />
              </div>
            ) : (
              pendingTasks.map((task) => (
                <div key={task.id} className="glass-card flex flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E] ring-1 ring-teal-200">
                        {task.category}
                      </span>
                      <StatusBadge status={task.status} />
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                      {task.id} · {task.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Requester: <strong>{task.requesterName}</strong> ({task.contactPhone})
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {task.address} · {task.location} · {task.scheduledFor}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => acceptVolunteerTask(task.id, volunteerName)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-2.5 text-xs font-bold text-white transition hover:bg-[#0F766E]"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    {tr('Accept Task')}
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 2. Active Assistance (Update Progress) */}
        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {tr('Active Assistance Tasks')} ({activeTasks.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Update task progress notes and transition from Accepted → In Progress → Completed.
          </p>

          <div className="mt-4 space-y-4">
            {activeTasks.length === 0 ? (
              <EmptyState
                icon={PlayCircle}
                title="No active tasks in progress"
                subtitle="Accept an open task above to start tracking progress."
              />
            ) : (
              activeTasks.map((task) => (
                <div key={task.id} className="rounded-2xl border border-blue-200 bg-blue-50/30 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[#0B5ED7]">
                        {task.id} · {task.category} · Assigned to {task.assignedVolunteer || volunteerName}
                      </span>
                      <h3 className="font-display text-base font-bold text-slate-900">{task.title}</h3>
                      <p className="text-xs text-slate-600">
                        {task.address} ({task.location}) · {task.scheduledFor}
                      </p>
                    </div>
                    <StatusBadge status={task.status} />
                  </div>

                  <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={getNote(task.id, task.progressNote)}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [task.id]: e.target.value }))
                      }
                      placeholder="Write progress update..."
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-[#0B5ED7]"
                    />
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          updateVolunteerTaskProgress(
                            task.id,
                            'In Progress',
                            getNote(task.id, task.progressNote)
                          )
                        }
                        className="rounded-xl bg-[#0B5ED7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#094BB0]"
                      >
                        Update In Progress
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateVolunteerTaskProgress(
                            task.id,
                            'Completed',
                            getNote(task.id, 'Assistance completed and confirmed.')
                          )
                        }
                        className="rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
                      >
                        {tr('Mark Completed')}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 3. Completed Assistance & Medical Requests */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {tr('Completed Assistance')} ({completedTasks.length})
            </h2>
            <div className="mt-4 space-y-3">
              {completedTasks.map((task) => (
                <div key={task.id} className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{task.id} · {task.title}</span>
                    <StatusBadge status={task.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{task.progressNote}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Volunteer: {task.assignedVolunteer} · {task.location}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-red-600" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Provider Aid &amp; Blood Queue ({medicalRequests.length})
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {medicalRequests.map((req) => (
                <div key={req.id} className="glass-card rounded-xl p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{req.id} · {req.title}</span>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{req.hospitalName} ({req.location})</p>
                  {req.status !== 'Fulfilled' && (
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateMedicalRequestStatus(req.id, 'Dispatched', `Coordinated by ${volunteerName}`)
                        }
                        className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#0B5ED7] hover:bg-blue-100"
                      >
                        Mark Dispatched
                      </button>
                      <button
                        type="button"
                        onClick={() => updateMedicalRequestStatus(req.id, 'Fulfilled')}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Mark Fulfilled
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
