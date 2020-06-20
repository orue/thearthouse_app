export const state = () => ({
  artwork: {},
  artworks: [],
  walls: [],
})

export const actions = {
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
    const walls = [
      {
        name: "default",
        imageUrl: "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/walls/background.jpg",
        wallDimensions: { height: 120, width: 180 },
        imageDimensions: { height: 3000, width: 4500 },
      },
      {
        name: "615wall",
        imageUrl: "https://storage.googleapis.com/thearthouse-webapp.appspot.com/resources/walls/615wall.jpg",
        wallDimensions: { height: 120, width: 228 },
        imageDimensions: { height: 3024, width: 4032 },
      },
    ]
    commit("setWalls", walls)
    return walls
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
