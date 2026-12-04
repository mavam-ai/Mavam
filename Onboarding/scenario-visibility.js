const newBusinessDemoKey = 'mavam.walkthrough.created-business';
const newBusinessExample = {name:'Santoso Day Spa', slug:'walkthrough-new-business', role:'Owner'};
const uninvitedEmailSteps = {signin: "Sign in", pilot: "Invitation required"};

// Paused in the onboarding walkthrough and scenario guide.
const pausedGoogleJourneys = new Set(['google', 'new-google']);

function isJourneyVisible(id) {
  return id !== 'many' && !pausedGoogleJourneys.has(id);
}
