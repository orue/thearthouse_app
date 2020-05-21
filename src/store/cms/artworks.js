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
    debugger
    await this.$axios.get(`/artworks/${params.artwork_id}`).then((res) => {
      let artwork = res.data
      commit("setArtwork", artwork)
    })
  },

  addArtwork({ commit }, artwork) {
    console.log(artwork)
    return this.$axios
      .post(`/artworks`, artwork)
      .then((res) => {
        commit("addArtwork", { ...artwork, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editArtwork({ commit, state }, editedArtwork) {
    return this.$axios.patch(`/artworks/${editedArtwork.id}`, editedArtwork).then((res) => {
      commit("setArtwork", editedArtwork)
      return state.artwork
    })
  },
}

export const mutations = {
  setArtworks(state, artworks) {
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
    console.log("getArtworkById")
    return state.artwork
  },
}
