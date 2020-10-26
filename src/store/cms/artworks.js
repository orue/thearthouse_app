export const state = () => ({
  artworks: [],
  artwork: {},
  artistSlug: "",
  pagination: {},
})

async function ResizeImage(imageUrl, height, width, axios, overwrite, maintainAspectRatio, imageName) {
  const response = await axios.post("/images/resize", { imageUrl, height, width, overwrite, maintainAspectRatio })
  const result = {}
  result[imageName] = response.data.imageUrl
  return result
}

export const actions = {
  async fetchArtworks({ commit, state }, { artistSlug }) {
    const url = artistSlug ? `/cms/artworks?artist=${artistSlug}` : "/cms/artworks"
    await this.$axios
      .get(url)
      .then((res) => {
        const artworks = res.data
        commit("setArtworks", artworks)
        return state.artworks
      })
      .catch((error) => {
        console.error(error)
      })
  },

  async fetchArtworkBySlug({ commit }, slug) {
    await this.$axios.get(`/artworks/${slug}`).then((res) => {
      let artwork = res.data
      commit("setArtwork", artwork)
    })
  },

  async addArtwork({ commit, state }, artwork) {
    const url = state.artistSlug ? `/artists/${state.artistSlug}/artworks` : `/artworks`
    return this.$axios
      .post(url, artwork)
      .then((res) => {
        let artworkData = res.data
        commit("addArtwork", artworkData)
        commit("setArtwork", artworkData)
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  editArtwork({ commit, state }, editedArtwork) {
    let originalArtist
    if (state.artwork.artist) originalArtist = state.artwork.artist.slug || "no-artist"
    else originalArtist = "no-artist"
    if (!editedArtwork.artist) editedArtwork.artist = { slug: "no-artist", name: "no-artist" }

    const url = `/artists/${originalArtist}/artworks/${editedArtwork.id}`
    return this.$axios.patch(url, editedArtwork).then((res) => {
      commit("setArtwork", { ...editedArtwork })
      return state.artwork
    })
  },

  async deleteArtwork({ commit }, artwork) {
    try {
      const artistSlug = artwork.artist.slug || "no-artist"
      await this.$axios.delete(`/artists/${artistSlug}/artworks/${artwork.id}`)
      commit("removeArtwork", artwork)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async addImage({ commit, state }, imageUrl) {
    try {
      const fileName = imageUrl.split("/").pop()
      const promises = []

      promises.push(ResizeImage(imageUrl, 0, 180, this.$axios, true, true, "thumbUrl_x180"))
      promises.push(ResizeImage(imageUrl, 265, 0, this.$axios, true, true, "thumbUrl_265x"))
      promises.push(ResizeImage(imageUrl, 80, 80, this.$axios, true, true, "cmsTableThumbUrl"))
      promises.push(ResizeImage(imageUrl, 130, 130, this.$axios, true, true, "cmsFormThumbUrl"))
      const results = await Promise.all(promises)
      const newImage = Object.assign({}, results[0], results[1], results[2], results[3])
      newImage.imageUrl = imageUrl
      newImage.fileName = fileName
      newImage.orderId = state.artwork.images.length + 1

      const addImageUrl = `/artists/${state.artistSlug}/artworks/${state.artwork.id}/addImage`
      this.$axios.patch(addImageUrl, newImage)

      commit("addImage", newImage)

      return newImage
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async createCoverImageThumbnail({ commit, state }, { fileName, imageUrl, uncroppedImageUrl }) {
    try {
      const coverImageUrl = await ResizeImage(imageUrl, 270, 270, this.$axios, true, true, "coverImageUrl")
      commit("setCoverImage", { coverImageUrl: coverImageUrl.coverImageUrl, fileName, uncroppedImageUrl })
      const coverImage = state.artwork.images.find((i) => i.fileName === fileName)

      const url = `/artists/${state.artwork.artist.slug}/artworks/${state.artwork.id}/coverImage`
      await this.$axios.$patch(url, coverImage)

      return coverImage
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async updateArtworkOrder({ state }, { artistId, artworks }) {
    const artworkOrder = artworks.map((artwork) => {
      return { id: artwork.id, orderId: artwork.orderId }
    })
    await this.$axios.patch(`/artists/${artistId}/artworkOrder`, artworkOrder)
  },

  async unpublishArtworks({ state }, { artistId, artworksToUnpublish }) {
    if (artworksToUnpublish.length > 0) {
      await this.$axios.patch(
        `/artists/${artistId}/unpublishArtworks`,
        artworksToUnpublish.map((a) => {
          return { id: a.id }
        })
      )
    }
  },
}

function coalesce(val) {
  if (val !== undefined) return val.toString()
  else return ""
}

export const mutations = {
  setArtworks(state, artworks) {
    state.artworks = artworks
  },

  setArtwork(state, artwork) {
    artwork.price = coalesce(artwork.price)
    artwork.height = coalesce(artwork.height)
    artwork.width = coalesce(artwork.width)
    artwork.depth = coalesce(artwork.depth)
    artwork.domesticShipping = coalesce(artwork.domesticShipping)
    artwork.internationalShipping = coalesce(artwork.internationalShipping)

    if (!artwork.publishDate) artwork.publishDate = undefined
    state.artwork = artwork
    state.artwork.images = JSON.parse(JSON.stringify(artwork.images))
  },

  addImage(state, image) {
    state.artwork.images.push(image)
  },

  removeArtwork(state, artwork) {
    state.artworks = state.artworks.filter((a) => a.id !== artwork.id)
  },

  setCoverImage(state, { coverImageUrl, fileName, uncroppedImageUrl }) {
    let coverImage = state.artwork.images.find((i) => i.fileName === fileName)
    coverImage.coverImageUrl = coverImageUrl
    coverImage.uncroppedImageUrl = uncroppedImageUrl
  },

  setEmails(state, emails) {
    state.emails = emails
  },

  addArtwork(state, artwork) {
    state.artworks.push(artwork)
  },

  setPageNum(state, newPage) {
    state.pagination.pageNum = newPage
  },

  setArtistSlug(state, artistSlug) {
    state.artistSlug = artistSlug
  },
}

function getOffsetArtwork(artworks, artwork, artistSlug, offset) {
  const artworksPool = artistSlug ? artworks.filter((a) => a.artist.slug === artistSlug) : artworks
  const currentIndex = artworksPool.findIndex((a) => a.slug === artwork.slug)
  const adjacentArtwork = currentIndex === -1 ? undefined : artworksPool[currentIndex + offset]

  if (adjacentArtwork)
    return {
      title: adjacentArtwork.title,
      url: `/cms/artists/${adjacentArtwork.artist.slug}/artworks/${adjacentArtwork.slug}/edit`,
    }
  else return { title: "", url: "" }
}

export const getters = {
  getAllArtworks(state) {
    return state.artworks
  },
  getArtwork(state) {
    return state.artwork
  },
  getArtworkImages(state) {
    return state.artwork.images
  },
  nextArtwork(state) {
    return getOffsetArtwork(state.artworks, state.artwork, state.artistSlug, 1)
  },
  previousArtwork(state) {
    return getOffsetArtwork(state.artworks, state.artwork, state.artistSlug, -1)
  },
}
