// The API stores UTC but the JSON string has no "Z", so add it before parsing
export const formatDate = (value: string) => {
  const utc = value.endsWith('Z') ? value : value + 'Z'
  return new Date(utc).toLocaleString('en-GB')
}