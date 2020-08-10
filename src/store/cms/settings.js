export const state = () => ({
  frontPageImages: [],
  galleryContactInfo: {},
  about: "",
})

export const actions = {
  async fetchAll({ commit, state }) {
    return this.$axios
      .get("/cms/settings")
      .then((res) => {
        commit("setAll", res.data)
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setAll(state, payload) {
    state.frontPageImages = payload.frontEndImages
    state.galleryContactInfo = payload.galleryContactInfo
    state.about = payload.about
  },
}

export const getters = {
  galleryContactInfo(state) {
    return state.galleryContactInfo
  },
  frontPageImages(state) {
    return state.frontPageImages
  },
}
