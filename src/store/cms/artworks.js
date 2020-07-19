export const state = () => ({
  artworks: [],
  artwork: {},
  pagination: {},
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

  async createNew({ commit }) {
    return this.$axios.post("artworks", {}).then((res) => {
      const artwork = res.data
      if (!artwork.title) artwork.title = ""
      if (!artwork.artist) artwork.artist = { slug: "", name: "" }
      if (!artwork.images) artwork.images = []
    })
  },

  addArtwork({ commit }, artwork) {
    const url = `/artists/${artwork.artist.slug}/artworks`
    return this.$axios
      .post(url, artwork)
      .then((res) => {
        commit("addArtwork", { ...artwork, id: res.data.id })
      })
      .catch((e) => {
        console.log(e)
      })
  },

  editArtwork({ commit, state }, editedArtwork) {
    const url = `/artists/${editedArtwork.artist.slug}/artworks/${editedArtwork.slug}`
    return this.$axios.patch(url, editedArtwork).then((res) => {
      commit("setArtwork", editedArtwork)
      return state.artwork
    })
  },

  deleteArtwork({ commit }, artwork) {
    const artistSlug = artwork.artist.slug
    return this.$axios.delete(`/artists/${artistSlug}/artworks/${artwork.slug}`).catch((err) => {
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

      commit("setCoverImageThumbnails", { imageUrl, coverImageUrl, cmsThumbUrl, uncroppedImageUrl })
      return coverImageUrl
    } catch (err) {
      console.log("editedArtwork.createCoverImageThumbnails failed")
      console.log(err)
    }
  },
}

export const mutations = {
  setArtworks(state, artworks) {
    state.artworks = artworks
  },

  setArtwork(state, artwork) {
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
}

export const getters = {
  getAllArtworks(state) {
    return state.artworks
  },
  getArtwork(state) {
    return state.artwork
  },
}
