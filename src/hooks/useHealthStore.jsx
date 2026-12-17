import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ASSISTANCE_PROVIDERS,
  BLOOD_DONORS,
  DOCTORS,
  HOSPITALS_AND_CLINICS,
  INITIAL_APPOINTMENTS,
  INITIAL_MEDICAL_REQUESTS,
  INITIAL_VOLUNTEERS,
  INITIAL_VOLUNTEER_TASKS,
} from '../data/mockData';
import { generateHourlySchedule } from '../utils/slotGenerator';
import { calculateFeeFromRating } from '../utils/doctorFee';
import { translate } from '../i18n/translations';

const STORAGE_KEY = 'vitality_health_demo_v5';

const DEFAULT_USER = {
  name: 'Suresh Kulkarni',
  email: 'suresh.kulkarni@example.in',
  phone: '+91 98220 44110',
  relativeName: 'Sunita Kulkarni',
  relativePhone: '+91 98221 55090',
  location: 'Pune',
  role: 'patient', // 'patient' | 'volunteer'
  signedIn: true,
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const HealthStoreContext = createContext(null);

export function HealthStoreProvider({ children }) {
  const saved = useMemo(() => loadInitialState(), []);

  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState({});
  const [roleView, setRoleView] = useState(saved?.roleView || 'patient');
  const [language, setLanguage] = useState(saved?.language || 'en');
  const [darkMode, setDarkMode] = useState(Boolean(saved?.darkMode));
  const [currentUser, setCurrentUser] = useState(saved?.currentUser || DEFAULT_USER);
  const [doctorSession, setDoctorSession] = useState(saved?.doctorSession || null);

  const [doctors, setDoctors] = useState(saved?.doctors || DOCTORS);
  const [appointments, setAppointments] = useState(
    saved?.appointments || INITIAL_APPOINTMENTS
  );
  const [medicalRequests, setMedicalRequests] = useState(
    saved?.medicalRequests || INITIAL_MEDICAL_REQUESTS
  );
  const [volunteerTasks, setVolunteerTasks] = useState(
    saved?.volunteerTasks || INITIAL_VOLUNTEER_TASKS
  );
  const [donors, setDonors] = useState(saved?.donors || BLOOD_DONORS);
  const [volunteers, setVolunteers] = useState(saved?.volunteers || INITIAL_VOLUNTEERS);
  const [contactMessages, setContactMessages] = useState(saved?.contactMessages || []);
  const [emergencyAlerts, setEmergencyAlerts] = useState(saved?.emergencyAlerts || []);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiInitialQuery, setAiInitialQuery] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const tr = useCallback((text) => translate(language, text), [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          roleView,
          language,
          darkMode,
          currentUser,
          doctorSession,
          doctors,
          appointments,
          medicalRequests,
          volunteerTasks,
          donors,
          volunteers,
          contactMessages,
          emergencyAlerts,
        })
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [
    roleView,
    language,
    darkMode,
    currentUser,
    doctorSession,
    doctors,
    appointments,
    medicalRequests,
    volunteerTasks,
    donors,
    volunteers,
    contactMessages,
    emergencyAlerts,
  ]);

  const notify = useCallback((message, tone = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3600);
  }, []);

  const navigate = useCallback((page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const switchRoleView = useCallback(
    (nextRole) => {
      setRoleView(nextRole);
      const label =
        nextRole === 'doctor'
          ? 'Doctor View (Demo Mode).'
          : nextRole === 'volunteer'
            ? 'Volunteer View (Demo Mode).'
            : 'Patient View (Demo Mode).';
      notify(`Switched to ${label}`, 'info');
    },
    [notify]
  );

  // --- Module 1: Appointments ---
  const bookAppointment = ({
    doctorId,
    date,
    slot,
    patientName,
    patientPhone,
    reason,
    needsTransport = false,
    transportAddress = '',
    paymentMethod = 'UPI',
    paymentDetails = '',
    paymentConfirmed = false,
  }) => {
    if (roleView === 'doctor') {
      return {
        ok: false,
        error: 'Doctors cannot book patient appointments from Doctor View. Switch to Patient View to book.',
      };
    }

    const doctor = doctors.find((d) => d.id === doctorId);
    if (!doctor) return { ok: false, error: 'Selected doctor was not found.' };

    if (!paymentConfirmed) {
      return {
        ok: false,
        error: `Please complete the simulated consultation payment of ₹${doctor.fee} before booking.`,
      };
    }

    const duplicate = appointments.find(
      (a) =>
        a.doctorId === doctorId &&
        a.date === date &&
        a.slot === slot &&
        !['Cancelled', 'Rejected', 'Expired'].includes(a.status)
    );
    if (duplicate) {
      return {
        ok: false,
        error: `The ${slot} slot on ${date} is already booked in this demo. Please pick another slot.`,
      };
    }

    const feeAmount = doctor.fee ?? calculateFeeFromRating(doctor.rating);
    const nowMs = Date.now();
    const txId = `PAY-${String(nowMs).slice(-6)}`;
    const newApt = {
      id: `APT-${2043 + appointments.length}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      facilityName: doctor.facilityName,
      location: doctor.location,
      date,
      slot,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      reason: reason.trim() || 'General consultation',
      status: 'Pending Approval',
      paidAmount: feeAmount,
      paymentMethod: `${paymentMethod}${paymentDetails ? ` (${paymentDetails})` : ''} (Demo)`,
      paymentStatus: 'Paid (Demo)',
      transactionId: txId,
      createdAt: new Date(nowMs).toISOString(),
      responseDeadline: new Date(nowMs + 30 * 60 * 1000).toISOString(),
      decisionNote: '',
    };

    setAppointments((prev) => [newApt, ...prev]);

    if (needsTransport) {
      const linkedTask = {
        id: `VOL-${305 + volunteerTasks.length}`,
        category: 'Hospital Transportation',
        title: `Ride to ${doctor.facilityName} (${doctor.name})`,
        requesterName: patientName.trim(),
        contactPhone: patientPhone.trim(),
        location: doctor.location,
        address: transportAddress.trim() || `${doctor.location} → ${doctor.facilityName}`,
        scheduledFor: `${date} · ${slot}`,
        notes: `Linked with appointment ${newApt.id}`,
        status: 'Pending',
        assignedVolunteer: '',
        progressNote: 'Auto-created from appointment booking',
        createdAt: new Date().toISOString(),
      };
      setVolunteerTasks((prev) => [linkedTask, ...prev]);
    }

    notify(`Paid ₹${feeAmount} (${txId}) & sent booking ${newApt.id}!`);
    return { ok: true, appointment: newApt };
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? {
              ...a,
              status,
              paymentStatus:
                status === 'Cancelled' && a.paidAmount ? 'Refunded (Demo)' : a.paymentStatus,
            }
          : a
      )
    );
    notify(`Appointment ${appointmentId} updated to ${status}.`, 'info');
  };

  // --- Doctor 30-Minute Accept / Reject Appointment ---
  const respondToAppointment = (appointmentId, decision, note = '') => {
    const target = appointments.find((a) => a.id === appointmentId);
    if (!target) return { ok: false, error: 'Appointment not found.' };

    if (
      target.responseDeadline &&
      Date.now() > new Date(target.responseDeadline).getTime()
    ) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === appointmentId && a.status === 'Pending Approval'
            ? {
                ...a,
                status: 'Expired',
                paymentStatus: a.paidAmount ? 'Refunded (Demo)' : a.paymentStatus,
                decisionNote: '30-minute doctor response window elapsed.',
              }
            : a
        )
      );
      return {
        ok: false,
        error: `The 30-minute response window for ${appointmentId} has expired.`,
      };
    }

    const nextStatus = decision === 'Accepted' ? 'Accepted' : 'Rejected';
    const cleanNote =
      note.trim() ||
      (nextStatus === 'Accepted'
        ? 'Accepted by doctor within 30-minute response window.'
        : 'Declined by doctor; slot released & demo fee refunded.');

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? {
              ...a,
              status: nextStatus,
              paymentStatus:
                nextStatus === 'Rejected' && a.paidAmount ? 'Refunded (Demo)' : a.paymentStatus,
              decisionNote: cleanNote,
              respondedAt: new Date().toISOString(),
            }
          : a
      )
    );
    notify(
      nextStatus === 'Accepted'
        ? `Appointment ${appointmentId} accepted!`
        : `Appointment ${appointmentId} rejected — 1h slot released & demo fee refunded.`,
      nextStatus === 'Accepted' ? 'success' : 'info'
    );
    return { ok: true };
  };

  // Auto-expire pending appointments whose 30-minute window passes
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setAppointments((prev) => {
        let changed = false;
        const next = prev.map((a) => {
          if (
            a.status === 'Pending Approval' &&
            a.responseDeadline &&
            now > new Date(a.responseDeadline).getTime()
          ) {
            changed = true;
            return {
              ...a,
              status: 'Expired',
              paymentStatus: a.paidAmount ? 'Refunded (Demo)' : a.paymentStatus,
              decisionNote: '30-minute response window expired automatically.',
            };
          }
          return a;
        });
        return changed ? next : prev;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // --- Doctor-Side: Total 1-Hour Slot & Lunch Time Builder ---
  const updateDoctorSchedule = (doctorId, nextSchedule) => {
    const startHour = Number(nextSchedule.startHour);
    const endHour = Number(nextSchedule.endHour);
    const hasLunch = Boolean(nextSchedule.hasLunch);
    const lunchStartHour = Number(nextSchedule.lunchStartHour);
    const lunchEndHour = Number(nextSchedule.lunchEndHour);

    const blockedHours = Array.isArray(nextSchedule.blockedHours)
      ? nextSchedule.blockedHours.map(Number)
      : [];

    if (endHour <= startHour) {
      return { ok: false, error: 'Shift end time must be after start time.' };
    }
    if (hasLunch && lunchEndHour <= lunchStartHour) {
      return { ok: false, error: 'Lunch end time must be after lunch start time.' };
    }

    const cleanSchedule = {
      startHour,
      endHour,
      hasLunch,
      lunchStartHour,
      lunchEndHour,
      blockedHours,
    };
    const { slots } = generateHourlySchedule(cleanSchedule);
    if (slots.length === 0) {
      return {
        ok: false,
        error: 'No bookable 1-hour slots remain after excluding lunch break. Please widen clinic hours.',
      };
    }

    const target = doctors.find((d) => d.id === doctorId);
    setDoctors((prev) =>
      prev.map((d) => (d.id === doctorId ? { ...d, schedule: cleanSchedule, slots } : d))
    );
    notify(
      `Updated ${target?.name || 'doctor'}: ${slots.length} one-hour slots configured.`
    );
    return { ok: true, slots };
  };

  // --- Module 2: Blood & Medical Assistance ---
  const submitMedicalRequest = ({
    type,
    title,
    bloodGroup = '',
    units = 1,
    location,
    hospitalName,
    patientName,
    contactPhone,
    urgency = 'Standard',
    notes = '',
  }) => {
    const matchingDonor = bloodGroup
      ? donors.find((d) => d.bloodGroup === bloodGroup && d.location === location && d.available) ||
        donors.find((d) => d.bloodGroup === bloodGroup && d.available)
      : null;

    const matchingProvider = ASSISTANCE_PROVIDERS.find((p) => p.location === location);

    const newReq = {
      id: `MED-${504 + medicalRequests.length}`,
      type,
      title: title.trim(),
      bloodGroup,
      units: Number(units || 1),
      location,
      hospitalName: hospitalName.trim() || 'Local Medical Center',
      patientName: patientName.trim(),
      contactPhone: contactPhone.trim(),
      urgency,
      notes: notes.trim(),
      matchedProvider: matchingDonor
        ? `${matchingDonor.name} (${matchingDonor.bloodGroup} Donor, ${matchingDonor.location})`
        : matchingProvider
          ? `${matchingProvider.name} (${matchingProvider.location})`
          : `Coordinating match in ${location}`,
      status: matchingDonor || matchingProvider ? 'Matched' : 'Pending',
      createdAt: new Date().toISOString(),
    };

    setMedicalRequests((prev) => [newReq, ...prev]);
    notify(`Demo request ${newReq.id} submitted (${newReq.status}).`);
    return { ok: true, request: newReq };
  };

  const updateMedicalRequestStatus = (requestId, status, providerNote) => {
    setMedicalRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status,
              matchedProvider: providerNote || req.matchedProvider,
            }
          : req
      )
    );
    notify(`Request ${requestId} marked as ${status}.`);
  };

  const registerBloodDonor = ({ name, bloodGroup, location, area, phone }) => {
    const cleanPhone = phone.trim();
    const masked =
      cleanPhone.length >= 6
        ? `${cleanPhone.slice(0, 8)} •••${cleanPhone.slice(-2)}`
        : '+91 98XXX •••00';
    const newDonor = {
      id: `don-${Date.now()}`,
      name: name.trim(),
      bloodGroup,
      location,
      area: area.trim() || location,
      lastDonated: 'Newly registered (Demo)',
      donationsCount: 0,
      available: true,
      verified: true,
      phoneMasked: masked,
    };
    setDonors((prev) => [newDonor, ...prev]);
    notify(`Registered "${newDonor.name}" (${bloodGroup}) in demo donor directory!`);
    return newDonor;
  };

  // --- Module 3: Community Support & Volunteer Assistance ---
  const submitVolunteerRequest = ({
    category,
    title,
    requesterName,
    contactPhone,
    location,
    address,
    scheduledFor,
    notes,
  }) => {
    const newTask = {
      id: `VOL-${305 + volunteerTasks.length}`,
      category,
      title: title.trim(),
      requesterName: requesterName.trim(),
      contactPhone: contactPhone.trim(),
      location,
      address: address.trim(),
      scheduledFor: scheduledFor.trim() || 'Flexible today',
      notes: notes.trim(),
      status: 'Pending',
      assignedVolunteer: '',
      progressNote: 'Waiting for a nearby community volunteer',
      createdAt: new Date().toISOString(),
    };
    setVolunteerTasks((prev) => [newTask, ...prev]);
    notify(`Community support request ${newTask.id} posted (Demo).`);
    return { ok: true, task: newTask };
  };

  const acceptVolunteerTask = (taskId, volunteerName) => {
    const actor = (volunteerName || currentUser?.name || 'Community Volunteer').trim();
    setVolunteerTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: 'Accepted',
              assignedVolunteer: actor,
              progressNote: `Accepted by ${actor}`,
            }
          : t
      )
    );
    notify(`Task ${taskId} accepted by ${actor}!`);
  };

  const updateVolunteerTaskProgress = (taskId, status, progressNote) => {
    setVolunteerTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status,
              progressNote: progressNote?.trim() || `Status updated to ${status}`,
            }
          : t
      )
    );
    notify(`Task ${taskId} updated to ${status}.`);
  };

  const registerVolunteer = ({ name, phone, location, skills, availability }) => {
    const newVol = {
      id: `vreg-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      location,
      skills,
      availability: availability || 'Weekends',
      verified: true,
    };
    setVolunteers((prev) => [newVol, ...prev]);
    setCurrentUser((prev) => ({
      ...prev,
      name: newVol.name,
      phone: newVol.phone,
      location: newVol.location,
      role: 'volunteer',
      signedIn: true,
    }));
    setRoleView('volunteer');
    notify(`Welcome ${newVol.name}! Volunteer profile created (Demo Mode).`);
    return newVol;
  };

  // --- Doctor Section Login (OTP + Aadhaar + Medical Certificate Verification) ---
  const loginVerifiedDoctor = ({
    name,
    email,
    phone,
    aadhaarNumber,
    certificateNumber,
    certificateFileName,
    certificateFileSize,
    certificateHash,
    specialization = 'General Medicine',
    location = 'Pune',
  }) => {
    const cleanName = (name || '').trim();
    const formattedName = cleanName.toLowerCase().startsWith('dr.')
      ? cleanName
      : `Dr. ${cleanName}`;
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').trim();
    const cleanAadhaar = (aadhaarNumber || '').replace(/\D/g, '');
    const cleanCertNo = (certificateNumber || '').trim().toUpperCase();

    let existing = doctors.find(
      (d) =>
        d.name.toLowerCase() === formattedName.toLowerCase() ||
        (d.hospitalEmail && d.hospitalEmail.toLowerCase() === cleanEmail)
    );

    if (!existing) {
      const defaultSchedule = {
        startHour: 9,
        endHour: 17,
        hasLunch: true,
        lunchStartHour: 13,
        lunchEndHour: 14,
        blockedHours: [],
      };
      const { slots } = generateHourlySchedule(defaultSchedule);
      existing = {
        id: `doc-${Date.now()}`,
        name: formattedName,
        hospitalEmail: cleanEmail,
        licenseNumber: cleanCertNo,
        specialization,
        qualification: 'MBBS, Verified Medical Practitioner',
        experienceYears: 5,
        facilityId: 'fac-1',
        facilityName: 'Vitality Partner Hospital',
        location,
        languages: ['English', 'Hindi'],
        fee: calculateFeeFromRating(4.8),
        rating: 4.8,
        availability: 'Today',
        bio: `Verified specialist logged into Vitality Doctor Hub (${cleanCertNo}).`,
        schedule: defaultSchedule,
        slots,
      };
      setDoctors((prev) => [existing, ...prev]);
    }

    const session = {
      doctorId: existing.id,
      name: formattedName,
      email: cleanEmail,
      phone: cleanPhone,
      aadhaarLast4: cleanAadhaar.slice(-4),
      certificateNumber: cleanCertNo,
      certificateFileName,
      certificateFileSize,
      certificateHash,
      otpVerified: true,
      aadhaarVerified: true,
      certificateVerified: true,
      verified: true,
      loggedInAt: new Date().toISOString(),
    };

    setDoctorSession(session);
    setRoleView('doctor');
    notify(`Verified & signed in as ${formattedName}.`);
    return { ok: true, session };
  };

  const logoutDoctorSession = () => {
    setDoctorSession(null);
    notify('Signed out of Doctor Hub.', 'info');
  };

  // --- Auth & Contact Demo Actions ---
  const loginDemoUser = ({ name, email, phone, relativeName, relativePhone, location, role }) => {
    const isPatient = (role || 'patient') === 'patient';
    const updated = {
      name: name?.trim() || currentUser.name,
      email: email?.trim() || currentUser.email,
      phone: phone?.trim() || currentUser.phone,
      relativeName: isPatient
        ? relativeName?.trim() || currentUser.relativeName || 'Family Relative'
        : currentUser.relativeName,
      relativePhone: isPatient
        ? relativePhone?.trim() || currentUser.relativePhone || ''
        : currentUser.relativePhone,
      location: location || currentUser.location,
      role: role || 'patient',
      signedIn: true,
    };
    setCurrentUser(updated);
    setRoleView(updated.role);
    notify(`Signed in as ${updated.name} (${updated.role} view — Demo).`);
  };

  // --- Patient Emergency SOS Alert (Ambulance 108 + Police 112 + Patient Relative) ---
  const triggerPatientEmergencyAlert = ({ note = '', location, relativeName, relativePhone }) => {
    const finalRelPhone = (relativePhone ?? currentUser?.relativePhone ?? '').trim();
    const finalRelName = (relativeName ?? currentUser?.relativeName ?? 'Family Relative').trim();
    if (finalRelPhone.replace(/\D/g, '').length < 10) {
      return {
        ok: false,
        error: 'Please provide a valid 10-digit relative mobile number to dispatch the emergency alert.',
      };
    }

    if (
      finalRelPhone !== currentUser?.relativePhone ||
      finalRelName !== currentUser?.relativeName
    ) {
      setCurrentUser((prev) => ({
        ...prev,
        relativeName: finalRelName,
        relativePhone: finalRelPhone,
      }));
    }

    const alertRecord = {
      id: `SOS-${Date.now().toString().slice(-4)}`,
      patientName: currentUser?.name || 'Patient',
      patientPhone: currentUser?.phone || '+91 98220 44110',
      location: location || currentUser?.location || 'Pune',
      note: note.trim() || 'Immediate medical & safety assistance requested',
      recipients: [
        { type: 'Ambulance', target: '108 Medical Dispatch', status: 'Notified (Demo)' },
        { type: 'Police', target: '112 Emergency Helpline', status: 'Notified (Demo)' },
        {
          type: 'Relative',
          target: `${finalRelName} (${finalRelPhone})`,
          status: 'Notified (Demo)',
        },
      ],
      triggeredAt: new Date().toISOString(),
    };

    setEmergencyAlerts((prev) => [alertRecord, ...prev]);
    notify(
      `SOS ${alertRecord.id}: Ambulance (108), Police (112) & Relative (${finalRelPhone}) notified (Demo).`,
      'info'
    );
    return { ok: true, alert: alertRecord };
  };

  const submitContactMessage = ({ name, email, topic, message }) => {
    const item = {
      id: `MSG-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      sentAt: new Date().toISOString(),
    };
    setContactMessages((prev) => [item, ...prev]);
    notify('Message received (Demo simulation — no email sent).');
    return item;
  };

  const resetAllDemoData = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setRoleView('patient');
    setCurrentUser(DEFAULT_USER);
    setDoctorSession(null);
    setDoctors(DOCTORS);
    setAppointments(INITIAL_APPOINTMENTS);
    setMedicalRequests(INITIAL_MEDICAL_REQUESTS);
    setVolunteerTasks(INITIAL_VOLUNTEER_TASKS);
    setDonors(BLOOD_DONORS);
    setVolunteers(INITIAL_VOLUNTEERS);
    setContactMessages([]);
    setEmergencyAlerts([]);
    notify('All demo data restored to initial sample records.', 'info');
  };

  const value = {
    currentPage,
    pageParams,
    navigate,
    roleView,
    switchRoleView,
    language,
    setLanguage,
    darkMode,
    setDarkMode,
    toggleDarkMode,
    tr,
    currentUser,
    doctorSession,
    facilities: HOSPITALS_AND_CLINICS,
    doctors,
    donors,
    providers: ASSISTANCE_PROVIDERS,
    appointments,
    medicalRequests,
    volunteerTasks,
    volunteers,
    contactMessages,
    emergencyAlerts,
    emergencyModalOpen,
    setEmergencyModalOpen,
    aiChatOpen,
    setAiChatOpen,
    aiInitialQuery,
    setAiInitialQuery,
    toast,
    notify,
    bookAppointment,
    updateAppointmentStatus,
    respondToAppointment,
    updateDoctorSchedule,
    submitMedicalRequest,
    updateMedicalRequestStatus,
    registerBloodDonor,
    submitVolunteerRequest,
    acceptVolunteerTask,
    updateVolunteerTaskProgress,
    registerVolunteer,
    loginDemoUser,
    triggerPatientEmergencyAlert,
    loginVerifiedDoctor,
    logoutDoctorSession,
    submitContactMessage,
    resetAllDemoData,
  };

  return (
    <HealthStoreContext.Provider value={value}>
      {children}
    </HealthStoreContext.Provider>
  );
}

export function useHealthStore() {
  const ctx = useContext(HealthStoreContext);
  if (!ctx) throw new Error('useHealthStore must be used inside HealthStoreProvider');
  return ctx;
}
