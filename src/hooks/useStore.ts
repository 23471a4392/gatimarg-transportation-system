import { useState, useEffect } from 'react';
import { store } from '../services/store';

export function useStore() {
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState({ ...store.getState() });
    });
    return unsubscribe;
  }, []);

  return {
    state,
    currentUser: state?.currentUser || null,
    users: Array.isArray(state?.users) ? state.users : [],
    buses: Array.isArray(state?.buses) ? state.buses : [],
    routes: Array.isArray(state?.routes) ? state.routes : [],
    trips: Array.isArray(state?.trips) ? state.trips : [],
    bookings: Array.isArray(state?.bookings) ? state.bookings : [],
    ticketCollections: Array.isArray(state?.ticketCollections) ? state.ticketCollections : [],
    reconciliations: Array.isArray(state?.reconciliations) ? state.reconciliations : [],
    attendance: Array.isArray(state?.attendance) ? state.attendance : [],
    leaveRequests: Array.isArray(state?.leaveRequests) ? state.leaveRequests : [],
    cleaningTasks: Array.isArray(state?.cleaningTasks) ? state.cleaningTasks : [],
    feedback: Array.isArray(state?.feedback) ? state.feedback : [],
    notifications: Array.isArray(state?.notifications) ? state.notifications : [],
    savedPassengers: Array.isArray(state?.savedPassengers) ? state.savedPassengers : [],
    loyaltyAccounts: Array.isArray(state?.loyaltyAccounts) ? state.loyaltyAccounts : [],
    workOrders: Array.isArray(state?.workOrders) ? state.workOrders : [],
    preTripInspections: Array.isArray(state?.preTripInspections) ? state.preTripInspections : [],
    supportTickets: Array.isArray(state?.supportTickets) ? state.supportTickets : [],
    crewDutyShifts: Array.isArray(state?.crewDutyShifts) ? state.crewDutyShifts : [],
    tripPnLRecords: Array.isArray(state?.tripPnLRecords) ? state.tripPnLRecords : [],
    conductorRemittances: Array.isArray(state?.conductorRemittances) ? state.conductorRemittances : [],
    corridors: Array.isArray(state?.corridors) ? state.corridors : [],
    sosIncidents: Array.isArray(state?.sosIncidents) ? state.sosIncidents : [],
    store,
  };
}
