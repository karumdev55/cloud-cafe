export function log(info) {
// Ensure consistent JSON logs
const base = {
ts: new Date().toISOString(),
app: 'cloud-cafe',
env: process.env.APP_ENV || 'dev',
requestId: process.env.AWS_REQUEST_ID,
};
// Merge and print as one line
console.log(JSON.stringify({ ...base, ...info }));
}