export async function Log(stack, level, pkg, message) {
  // For the frontend, you might proxy this log via your backend or call the external API directly
  await fetch('http://20.244.56.144/evaluation-service/logs', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ stack, level, package: pkg, message }),
  });
}
