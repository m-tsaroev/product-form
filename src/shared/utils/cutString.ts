export const cutString = (str?: string) => {
  if (!str) {
    return '...'
  }

  if (str.length > 50) {
    str = str.split('').filter((_, index) => index <= 50).join('') + '...'
  }

  return str
}