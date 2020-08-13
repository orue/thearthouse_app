export const state = () => ({
  artwork: {},
  artworks: [],
})

export const actions = {
  async fetchArtworks({ commit, state }, artistSlug) {
    const url = `/artists/${artistSlug}/artworks`
    await this.$axios
      .get("/artworks")
      .then((res) => {
        const artworks = res.data
        commit("setArtworks", artworks)
        return state.artworks
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtworkBySlug({ commit }, { artistSlug, artworkSlug }) {
    await this.$axios
      .get(`/artists/${artistSlug}/artworks/${artworkSlug}`)
      .then((res) => {
        const artwork = res.data
        commit("setArtwork", artwork)
        return state.artwork
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setArtworks(state, artworks) {
    state.artworks = artworks
  },

  setArtwork(state, artwork) {
    state.artwork = artwork
  },
}
