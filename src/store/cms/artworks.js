export const state = () => ({
  artworks: [],
  artwork: {},
  artistSlug: "",
  pagination: {},
  artworkOrder: [],
})

export const actions = {
  async fetchArtworks({ commit, state }) {
    await this.$axios
      .get("/artworks")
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
      const feThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 180,
        overwrite: true,
      })
      const frontEndThumbUrl = feThumbResizeResponse.data.imageUrl
      commit("addImage", { imageUrl, fileName, frontEndThumbUrl })

      return frontEndThumbUrl
    } catch (err) {
      console.log("editedArtwork.addImage failed")
      console.log(err)
    }
  },

  async createCoverImageThumbnails({ commit, state }, { imageUrl, uncroppedImageUrl }) {
    try {
      const coverImageResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 270,
        width: 270,
        overwrite: true,
      })
      const coverImageUrl = coverImageResizeResponse.data.imageUrl
      const cmsResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 120,
        width: 120,
        overwrite: true,
      })
      const cmsThumbUrl = cmsResizeResponse.data.imageUrl

      const editPayload = { imageUrl, coverImageUrl, cmsThumbUrl, uncroppedImageUrl }

      await this.$axios.$patch(`/artists/${state.artwork.artist.slug}/artworks/${state.artwork.id}`, editPayload)
      commit("setCoverImageThumbnails", editPayload)
      return editPayload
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
    if (!artwork.publishDate) artwork.publishDate = undefined
    state.artwork = artwork
  },

  addImage(state, image) {
    state.artwork.images.push(image)
  },

  setCoverImageThumbnails(state, coverImages) {
    let coverImage = state.artwork.images.find((image) => {
      return image.imageUrl === coverImages.uncroppedImageUrl
    })
    if (coverImage) {
      coverImage.cmsThumbUrl = coverImages.cmsThumbUrl
      coverImage.coverImageUrl = coverImages.coverImageUrl
    } else {
      console.log("no coverImage set yet")
    }
    state.artwork.coverImageUrl = coverImages.coverImageUrl
    state.artwork.cmsThumbUrl = coverImages.cmsThumbUrl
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
}
