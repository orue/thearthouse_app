export const state = () => ({
  artworks: [],
  artwork: {},
  artistSlug: "",
  pagination: {},
  artworkOrder: [],
})

async function ResizeImage(imageUrl, height, width, axios, overwrite, imageName) {
  const response = await axios.post("/images/resize", { imageUrl, height, width, overwrite })
  const result = {}
  result[imageName] = response.data.imageUrl
  return result
}

export const actions = {
  async fetchArtworks({ commit, state }) {
    await this.$axios
      .get("/cms/artworks")
      .then((res) => {
        const artworks = res.data
        commit("setArtworks", artworks)
        return state.artworks
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtworkBySlug({ commit }, slug) {
    await this.$axios.get(`/artworks/${slug}`).then((res) => {
      let artwork = res.data
      commit("setArtwork", artwork)
    })
  },

  addArtwork({ commit, state }, artwork) {
    const url = state.artistSlug ? `/artists/${state.artistSlug}/artworks` : `/artworks`
    return this.$axios
      .post(url, artwork)
      .then((res) => {
        let artworkData = res.data
        commit("addArtwork", artworkData)
        commit("setArtwork", artworkData)
      })
      .catch((e) => {
        console.log(e)
      })
  },

  editArtwork({ commit, state }, editedArtwork) {
    //!+0:  all this no-artist stuff can be removed after we have a "choose artist" modal before getting to the ArtistForm
    let originalArtist
    if (state.artwork.artist) originalArtist = state.artwork.artist.slug || "no-artist"
    else originalArtist = "no-artist"
    if (!editedArtwork.artist) editedArtwork.artist = { slug: "no-artist", name: "no-artist" }

    const url = `/artists/${originalArtist}/artworks/${editedArtwork.id}`
    return this.$axios.patch(url, editedArtwork).then((res) => {
      commit("setArtwork", editedArtwork)
      return state.artwork
    })
  },

  deleteArtwork({ commit }, artwork) {
    const artistSlug = artwork.artist.slug || "no-artist"
    return this.$axios.delete(`/artists/${artistSlug}/artworks/${artwork.id}`).catch((err) => {
      console.log(err)
    })
  },

  async addImage({ commit, state }, imageUrl) {
    try {
      const fileName = imageUrl.split("/").pop()
      const thumbUrl_x180 = await ResizeImage(imageUrl, 0, 180, this.$axios, true)
      const thumbUrl_180x = await ResizeImage(imageUrl, 180, 0, this.$axios, true)
      const thumbUrl_265x = await ResizeImage(imageUrl, 265, 0, this.$axios, true)
      commit("addImage", { imageUrl, fileName, thumbUrl_x180, thumbUrl_180x, thumbUrl_265x })

      return { thumbUrl_x180, thumbUrl_180x, thumbUrl_265x }
    } catch (err) {
      console.log("editedArtwork.addImage failed")
      console.log(err)
    }
  },

  async createCoverImageThumbnails({ commit, state }, { fileName, imageUrl, uncroppedImageUrl }) {
    try {
      const promises = []
      promises.push(ResizeImage(imageUrl, 270, 270, this.$axios, true, "coverImageUrl"))
      promises.push(ResizeImage(imageUrl, 120, 120, this.$axios, true, "cmsThumbUrl"))

      const results = await Promise.all(promises)
      const coverImage = Object.assign({}, results[0], results[1])
      coverImage.fileName = fileName
      coverImage.imageUrl = uncroppedImageUrl

      await this.$axios.$patch(`/artists/${state.artwork.artist.slug}/artworks/${state.artwork.id}/coverImage`, coverImage)
      commit("setCoverImage", coverImage)
      return coverImage
    } catch (err) {
      console.log("editedArtwork.createCoverImageThumbnails failed")
      console.log(err)
    }
  },

  async trackArtworkOrder({ commit }, newArtworks) {
    const newOrder = newArtworks.map((artwork) => {
      return { id: artwork.id, orderId: artwork.orderId }
    })
    commit("setArtworkOrder", newOrder)
  },

  async updateArtworkOrder({ state }, artistId) {
    if (state.artworkOrder.length > 0) {
      await this.$axios.patch(`/artists/${artistId}/artworkOrder`, state.artworkOrder)
    }
  },
}

export const mutations = {
  setArtworks(state, artworks) {
    state.artworks = artworks
  },

  setArtwork(state, artwork) {
    if (artwork.price) artwork.price = artwork.price.toString()
    if (artwork.height) artwork.height = artwork.height.toString()
    if (artwork.width) artwork.width = artwork.width.toString()
    if (artwork.depth) artwork.depth = artwork.depth.toString()
    if (artwork.domesticShipping) artwork.domesticShipping = artwork.domesticShipping.toString()
    if (artwork.internationalShipping) artwork.internationalShipping = artwork.internationalShipping.toString()
    if (!artwork.publishDate) artwork.publishDate = undefined
    state.artwork = artwork
  },

  addImage(state, image) {
    state.artwork.images.push(image)
  },

  setCoverImage(state, coverImage) {
    const images = state.artwork.images.filter((i) => {
      return i.fileName !== coverImage.fileName
    })
    images.push(coverImage)
    state.artwork.images = images
    state.artwork.coverImage = coverImage.fileName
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

  setArtworkOrder(state, artworkOrder) {
    state.artworkOrder = artworkOrder
  },

  setArtistSlug(state, artistSlug) {
    state.artistSlug = artistSlug
  },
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
}
