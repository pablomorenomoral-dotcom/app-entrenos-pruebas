// Dirección del servidor (Google Apps Script de Pablo).
window.EHNM_API = 'https://script.google.com/macros/s/AKfycbyjSd7sV3auxivOTniDXHjiKC2mNENI4DuEqHdKcxhuksNe_YXZoTYlYRpJEhtAfK3M/exec';
window.EHNM_VERSION = '3.1.0-a115-pruebas';
window.EHNM_PRUEBAS = true;
window.EHNM_NS = 'pruebas:';   // los datos de pruebas nunca se mezclan con los de la app de los clientes
// Siempre por conexión segura (sin HTTPS el navegador bloquea la comprobación de la clave y el modo sin conexión).
if (location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) location.replace('https:' + location.href.slice(5));
