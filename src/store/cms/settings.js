export const state = () => ({
  frontPageImages: [],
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
  async updateAll({ commit, state }, { about, frontPageImages, galleryContactInfo }) {
    try {
      const payload = {}
      if (about && about !== state.about) {
        payload.about = about
      }
      if (frontPageImages && frontPageImages !== state.frontPageImages) {
        payload.frontPageImages = frontPageImages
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
    state.frontPageImages = payload.frontPageImages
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
  frontPageImages(state) {
    return state.frontPageImages
  },
  about(state) {
    return state.about
  },
}
