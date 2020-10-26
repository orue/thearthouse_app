import Vue from "vue"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
  artworkData: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
})

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    await this.$axios
      .get("/exhibitions/all", { params: filter })
      .then((res) => {
        const exhibitions = res.data.exhibitions
        const { count, pageCount } = res.data
        commit("setExhibitions", exhibitions)
        commit("setPagination", { count, pageCount })
        return state.exhibitions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchExhibitionById({ commit, state }, slug) {
    await this.$axios
      .get(`/exhibitions/${slug}`)
      .then((res) => {
        const exhibition = res.data
        commit("setExhibition", exhibition)
        return state.exhibition
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchAllArtworkData({ commit, state }) {
    await this.$axios
      .get("/exhibitions/artworks")
      .then((res) => {
        const artworkData = res.data
        commit("setArtworkData", artworkData)
        return state.artworkData
      })
      .catch((error) => Promise.reject(error))
  },

  addExhibition({ commit }, exhibition) {
    const createdExhibition = {
      ...exhibition,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/exhibitions`, createdExhibition)
      .then((res) => {
        const newExhibition = { ...createdExhibition, id: res.data.id }
        commit("addExhibition", newExhibition)
        commit("setExhibition", newExhibition)
      })
      .catch((error) => {
        throw error
      })
  },

  editExhibition({ commit, state }, editedExhibition) {
    this.$axios
      .patch(`/exhibitions/${editedExhibition.id}`, editedExhibition)
      .then((res) => {
        commit("setExhibition", { ...editedExhibition })
      })
      .catch((error) => {
        throw error
      })
  },
  async deleteExhibition({ commit }, deletedExhibition) {
    try {
      await this.$axios.$delete(`/exhibitions/${deletedExhibition.id}`)
      commit("removeExhibition", deletedExhibition)
    } catch (error) {
      return Promise.reject(error)
    }
  },
  async createThumbnails({ commit, dispatch, state }, { imageUrl }) {
    try {
      const cmsResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 90,
        width: 120,
        overwrite: true,
      })
      const cmsThumbUrl = cmsResizeResponse.data.imageUrl

      const featureResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 600,
        width: 800,
        overwrite: true,
      })
      const featureImageUrl = featureResizeResponse.data.imageUrl
      const editPayload = { thumbUrl: cmsThumbUrl, featureImageUrl: featureImageUrl, imageUrl: imageUrl }
      await this.$axios.$patch(`/exhibitions/${state.exhibition.id}`, editPayload)
      commit("setImageUrls", editPayload)

      return editPayload
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setExhibitions(state, exhibitions) {
    state.exhibitions = exhibitions
  },

  setExhibition(state, exhibition) {
    state.exhibition = exhibition
    if (exhibition.artworks) state.exhibition.artworks = JSON.parse(JSON.stringify(exhibition.artworks))
    else state.exhibition.artworks = []
  },

  addExhibition(state, exhibition) {
    state.exhibitions.push(exhibition)
  },

  removeExhibition(state, exhibition) {
    state.exhibitions = state.exhibitions.filter((a) => a.id !== exhibition.id)
  },

  setArtworkData(state, artworkData) {
    state.artworkData = artworkData
  },

  setImageUrls(state, payload) {
    state.exhibition.featureImageUrl = payload.featureImageUrl
    state.exhibition.cmsThumbUrl = payload.cmsThumbUrl
    state.exhibition.imageUrl = payload.imageUrl
  },

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },
}

export const getters = {
  getAllExhibitions(state) {
    return state.exhibitions
  },
  getExhibition(state) {
    return state.exhibition
  },
  getCurrentPage(state) {
    return state.pagination.pageNum
  },
  getArtworkData(state) {
    return state.artworkData
  },
}
