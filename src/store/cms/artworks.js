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
    return this.$axios
      .post("/artworks", artwork)
      .then((res) => {
        commit("addArtwork", { ...artwork, id: res.data.id })
      })
      .catch((e) => console.log(e))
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

  async createThumbnails({ commit, state }, imageUrl) {
    try {
      const cmsThumbDimensions = { height: 120, width: 120 }
      const cmsResizeResponse = await this.$axios.post("/images/resize", { imageUrl, ...cmsThumbDimensions })
      const cmsThumbUrl = cmsResizeResponse.data.imageUrl
      console.log(`cmsThumbUrl = ${cmsThumbUrl}`)

      const feThumbImageDimensions = { height: 180 }
      const feThumbResizeResponse = await this.$axios.post("/images/resize", { imageUrl, ...feThumbImageDimensions })
      const feThumbUrl = feThumbResizeResponse.data.imageUrl
      console.log(`feThumbUrl = ${feThumbUrl}`)

      const editPayload = { thumbUrl: cmsThumbUrl, feThumbUrl: feThumbUrl, imageUrl: imageUrl }
      return editPayload
    } catch (err) {
      console.log("editedArtwork.createThumbnails failed")
      console.log(err)
    }
  },
}

export const mutations = {
  setArtworks(state, artworks) {
    debugger
    state.artworks = artworks
  },

  setArtwork(state, artwork) {
    state.artwork = artwork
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
