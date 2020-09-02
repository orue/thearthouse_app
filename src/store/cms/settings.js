export const state = () => ({
  homePage: [],
  galleryContactInfo: {},
  about: "",
})

export const actions = {
  async fetchAll({ commit }) {
    return this.$axios
      .get("/cms/settings")
      .then((res) => {
        commit("setAll", res.data)
      })
      .catch((error) => Promise.reject(error))
  },
  async updateAll({ commit, state }, { about, homePage, galleryContactInfo }) {
    try {
      const payload = {}
      if (about && about !== state.about) {
        payload.about = about
      }
      if (homePage && homePage !== state.homePage) {
        payload.homePage = homePage
      }
      if (galleryContactInfo && galleryContactInfo !== state.galleryContactInfo) {
        payload.galleryContactInfo = galleryContactInfo
      }
      if (Object.keys(payload).length > 0) {
        await this.$axios.patch("/cms/settings", payload)
      }
      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setAll(state, payload) {
    state.homePage = payload.homePage
    state.galleryContactInfo = payload.galleryContactInfo
    state.about = payload.about
  },
  setAbout(state, about) {
    state.about = about
  },
}

export const getters = {
  galleryContactInfo(state) {
    return state.galleryContactInfo
  },
  homePage(state) {
    return state.homePage
  },
  bannerImages(state) {
    return state.homePage.bannerImages
  },
  tiles(state) {
    return state.homePage.tiles
  },
  about(state) {
    return state.about
  },
}
