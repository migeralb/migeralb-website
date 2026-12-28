// Meetup Ops backend, Apps Script web app deployed by Elias 23 Dec 2026.
window.MEETUP_OPS_API = "https://script.google.com/macros/s/AKfycbzEh-Zsf0HAP15iEUPLF0LgvoZoFQ0PBVeUQEq1v-TlQF2eeteS5J3ZLJ3v53raQjsc/exec";
// Migera Ops v1 staging: true = payloads queue on the phone only, nothing
// reaches the sheets. Set false only at go-live, after Elias/George approve.
window.MIGERA_OPS_STAGING = true;
// Clock geofence placeholders. George/Elias set real branch coordinates
// here (lat/lng) and radius before Clock go-live. Null = clock blocked.
window.MIGERA_OPS_BRANCH_GEO = {
  Kaslik:   { lat: null, lng: null, radiusM: 100 },
  Dekwaneh: { lat: null, lng: null, radiusM: 100 },
  Jounieh:  { lat: null, lng: null, radiusM: 100 }
};
