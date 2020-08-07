import Vue from "vue"

export const state = () => ({
  artist: {},
  artists: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
})

export const actions = {
  async fetchArtists({ commit, state, rootState }, filter) {
    const params = {
      ...filter,
    }

    await this.$axios
      .get("/artists", { params: params })
      .then((res) => {
        const artists = res.data.artists
        const { count, pageCount } = res.data
        commit("setArtists", artists)
        commit("setPagination", { count, pageCount })
        return state.artists
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistBySlug({ commit }, slug) {
    await this.$axios
      .get(`/artists/${slug}/with/artworks`)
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

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },
}
