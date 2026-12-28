// Meetup Ops backend, Apps Script web app deployed by Elias 23 Dec 2026.
window.MEETUP_OPS_API = "https://script.google.com/macros/s/AKfycbzEh-Zsf0HAP15iEUPLF0LgvoZoFQ0PBVeUQEq1v-TlQF2eeteS5J3ZLJ3v53raQjsc/exec";
// Migera Ops v1 staging: true = payloads queue on the phone only, nothing
// reaches the sheets. Set false only at go-live, after Elias/George approve.
window.MIGERA_OPS_STAGING = true;
// Clock geofence. Kaslik/Dekwaneh/Jounieh pins set by Elias 28 Dec 2026.
// Null = clock blocked for that branch.
window.MIGERA_OPS_BRANCH_GEO = {
  Kaslik:   { lat: 33.9812123, lng: 35.617314, radiusM: 100 },
  Dekwaneh: { lat: 33.8781723, lng: 35.5501595, radiusM: 100 },
  Jounieh:  { lat: 33.9829776, lng: 35.6309555, radiusM: 100 }
};
