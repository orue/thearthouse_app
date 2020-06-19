import Vue from "vue"

export const state = () => ({
  artwork: {},
  artworks: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
  walls: [],
})

export const actions = {
  async fetchArtworks({ commit, state, rootState }, filter) {
    const params = {
      ...filter,
      published: 1,
    }

    await this.$axios
      .get(`/artworks`, { params: params })
      .then((res) => {
        const Artworks = res.data.Artworks
        const { count, pageCount } = res.data
        commit("setArtworks", Artworks)
        commit("setPagination", { count, pageCount })
        return state.artworks
      })
      .catch((error) => Promise.reject(error))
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

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },

  setWalls(state, walls) {
    state.walls = walls
  },
}
