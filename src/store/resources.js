const _ = require("Lodash")

export const state = () => ({
  artists: {},
  artworks: {},
  press: {},
})

export const actions = {
  async fetchAll({ commit, state }) {
    return this.$axios
      .get("/resources")
      .then((res) => {
        const resources = res.data
        commit("setAll", resources)
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setAll(state, resources) {
    state.press = resources.press
    state.artworks = resources.artworks
    state.artists = resources.artists
  },
}

export const getters = {
  pressCategories(state) {
    return state.press.categories || []
  },
  gender(state) {
    return state.artists.gender || []
  },
  classification(state) {
    return state.artworks.classification || []
  },
  medium(state) {
    return state.artworks.medium || []
  },
  salesFlagOptions(state) {
    return state.artworks.salesFlagOptions || []
  },
  artworkCategories(state) {
    const lists = _.values(state.artworks.categories)
    return [].concat.apply([], lists)
  },
}
