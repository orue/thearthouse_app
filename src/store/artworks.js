export const state = () => ({
  artwork: {},
  artworks: [],
  walls: [],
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

  async fetchArtworksByArtistId({ commit, state }, artistId) {
    await this.$axios
      .get(`/artists/${artistId}/artworks`)
      .then((res) => {
        const artworks = res.data
        commit("setArtworks", artworks)
        return state.artworks
      })
      .catch((error) => {
        Promise.reject(error)
      })
  },

  async fetchArtworkBySlug({ commit }, slug) {
    await this.$axios
      .get(`/artworks/${slug}`)
      .then((res) => {
        commit("setArtwork", res.data)
        return state.Artwork
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchWalls({ commit }) {
    await this.$axios
      .get("/resources/artworks/walls")
      .then((res) => {
        commit("setWalls", res.data)
        return state.walls
      })
      .catch((error) => {
        console.log(error)
        Promise.reject(error)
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

  setWalls(state, walls) {
    state.walls = walls
  },
}
