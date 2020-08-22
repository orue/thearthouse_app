export const state = () => ({
  artwork: {},
  artworks: [],
  artist: {},
})

export const actions = {
  async fetchArtworks({ commit, state }, artistSlug) {
    const url = `/artists/${artistSlug}/artworks`
    await this.$axios
      .get(url)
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
        commit("setArtist", artwork.artist)
        return state.artwork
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
    const newArtwork = state.artworks.find((a) => a.id === artwork.id)
    if (newArtwork) {
      state.artwork = { ...newArtwork, url: `/artists/${state.artist.slug}/artworks/${state.artwork.slug}` }
    } else {
      debugger
      state.artwork = { ...artwork, url: `/artists/${state.artist.slug}/artworks/${state.artwork.slug}` }
    }
  },

  setArtist(state, artist) {
    state.artist = { ...artist, url: `/artists/${artist.slug}` }
  },

  setWalls(state, walls) {
    state.walls = walls
  },
}
