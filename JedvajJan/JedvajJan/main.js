// Authenticating
window.isSignedIn = () => localStorage.username && localStorage.token;
if (window.isSignedIn()) signIn(localStorage);