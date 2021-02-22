async function ResizeImage(imageUrl, height, width, axios, overwrite, maintainAspectRatio, imageName) {
  const response = await axios.post("/images/resize", { imageUrl, height, width, overwrite, maintainAspectRatio })
  const result = {}
  result[imageName] = response.data.imageUrl
  return result
}

export default async function (imageUrl, axios) {
  const fileName = imageUrl.split("/").pop()
  const promises = []

  promises.push(ResizeImage(imageUrl, 0, 180, axios, true, true, "thumbUrl_x180"))
  promises.push(ResizeImage(imageUrl, 265, 0, axios, true, true, "thumbUrl_265x"))
  promises.push(ResizeImage(imageUrl, 80, 80, axios, true, true, "cmsTableThumbUrl"))
  promises.push(ResizeImage(imageUrl, 130, 130, axios, true, true, "cmsFormThumbUrl"))
  const results = await Promise.all(promises)
  const newImage = Object.assign({}, results[0], results[1], results[2], results[3])
  newImage.imageUrl = imageUrl
  newImage.fileName = fileName

  return newImage
}
