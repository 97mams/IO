export const getLocation = (location:string):String => {
  const locationPath = location.split('/')[1]
  return locationPath
}