export function isValidUrl(url) {
  return /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/.test(url);
}

export function isValidShortcode(code) {
  return /^[a-zA-Z0-9]{4,8}$/.test(code);
}

export function isValidExpiry(value) {
  return Number.isInteger(Number(value)) && Number(value) > 0;
}
