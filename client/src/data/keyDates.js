const keyDatesData = [
  { id: 1, event: "Voter Registration Check", date: "2026-02-01", description: "Ensure your name is on the electoral roll before the next election. Visit nvsp.in or the Voter Helpline app to verify.", icon: "ClipboardList", urgencyThreshold: { urgent: 7, soon: 30 } },
  { id: 2, event: "State Assembly Elections", date: "2026-10-15", description: "Several states are expected to hold assembly elections. Check ECI announcements for your state's schedule.", icon: "CalendarCheck", urgencyThreshold: { urgent: 7, soon: 30 } },
  { id: 3, event: "National Voters' Day", date: "2027-01-25", description: "Celebrated every January 25th to encourage voter participation and honor new voters. Theme events held across all states.", icon: "Star", urgencyThreshold: { urgent: 14, soon: 60 } },
  { id: 4, event: "Next Lok Sabha Election", date: "2029-04-01", description: "The 19th Lok Sabha general election is expected in April-May 2029. Start preparing by verifying your voter registration.", icon: "Flag", urgencyThreshold: { urgent: 30, soon: 180 } }
];

export default keyDatesData;
