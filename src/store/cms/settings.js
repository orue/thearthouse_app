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
      if (about && about !== state.about) {
        await this.$axios.patch("/cms/settings/about", { about })
      }
      if (frontPageImages && frontPageImages !== state.frontPageImages) {
        await this.$axios.patch("/cms/settings/frontPageImages", frontPageImages)
      }
      if (galleryContactInfo && galleryContactInfo !== state.galleryContactInfo) {
        await this.$axios.patch("/cms/settings/galleryContactInfo", galleryContactInfo)
      }
      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setAll(state, payload) {
    state.frontPageImages = payload.frontEndImages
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
