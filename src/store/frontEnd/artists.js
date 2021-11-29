export const state = () => ({
  artist: {},
  artists: [],
})

export const actions = {
  async fetchArtists({ commit, state }, filter) {
    const params = {
      ...filter,
    }

    await this.$axios
      .get("/artists", { params: params })
      .then((res) => {
        const artists = res.data
        commit("setArtists", artists)

        return state.artists
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistBySlug({ commit }, slug) {
    await this.$axios
      .get(`/artists/${slug}`)
      .then((res) => {
        const artist = res.data
        commit("setArtist", artist)
        return state.artist
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setArtists(state, artists) {
    state.artists = artists
  },

  setArtist(state, artist) {
    state.artist = artist
  },
}

export const getters = {
  forSaleArtworks(state) {
    return state.artist.artworks.filter((a) => {
      return a.salesFlag === "For Sale"
    })
  },
  notForSaleArtworks(state) {
    return state.artist.artworks.filter((a) => {
      return a.salesFlag !== "For Sale"
    })
  },
  artistUrls(state) {
    console.log("artistUrls", state.artists)
    return state.artists.map((a) => {
      return { name: a.name, url: `/artists/${a.slug}` }
    })
  },
}
