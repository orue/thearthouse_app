import Vue from "vue"

export const state = () => ({
  artworks: [],
  artwork: {},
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

  async fetchArtworkById({ commit }, params) {
    await this.$axios.get(`/artworks/${params.artwork_id}`).then((res) => {
      let artwork = res.data
      commit("setArtwork", artwork)
    })
  },

  addArtwork({ commit }, artwork) {
    const url = `/artists/${artwork.artist.id}/artworks`
    debugger
    return this.$axios
      .post(url, artwork)
      .then((res) => {
        commit("addArtwork", { ...artwork, id: res.data.id })
      })
      .catch((e) => {
        debugger
        console.log(e)
      })
  },

  editArtwork({ commit, state }, editedArtwork) {
    return this.$axios
      .patch(`/artists/${editedArtwork.artist.id}/artworks/${editedArtwork.id}`, editedArtwork)
      .then((res) => {
        commit("setArtwork", editedArtwork)
        return state.artwork
      })
  },

  deleteArtwork({ commit }, artwork) {
    const artistId = artwork.artist.id
    return this.$axios.delete(`/artists/${artistId}/artworks/${artwork.id}`).catch((err) => {
      console.log(err)
    })
  },

  async createFrontEndThumbnail({ commit, state }, imageUrl) {
    try {
      const feThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 180,
        overwrite: true,
      })
      const frontEndThumbUrl = feThumbResizeResponse.data.imageUrl
      return frontEndThumbUrl
    } catch (err) {
      console.log("editedArtwork.createThumbnails failed")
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
      console.log("editedArtwork.createThumbnails failed")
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

  setCoverImageThumbnails(state, coverImages) {
    let coverImage = state.artwork.images.find((image) => {
      return image.imageUrl === coverImages.uncroppedImageUrl
    })
    coverImage.cmsThumbUrl = coverImages.cmsThumbUrl
    coverImage.coverImageUrl = coverImages.coverImageUrl

    state.artwork.coverImageUrl = coverImages.coverImageUrl
    state.artwork.cmsThumbUrl = coverImages.cmsThumbUrl
  },

  setEmails(state, emails) {
    state.emails = emails
  },

  addArtwork(state, artwork) {
    state.artworks.push(artwork)
  },
}

export const getters = {
  getAllArtworks(state) {
    return state.artworks
  },
  getArtworkById(state) {
    return state.artwork
  },
}
