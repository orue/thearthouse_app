import Vue from "vue"

export const state = () => ({
  auction: {},
  auctions: [],
  artworkData: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
})

export const actions = {
  async fetchAuctions({ commit, state }, filter) {
    await this.$axios
      .get("/auctions/all", { params: filter })
      .then((res) => {
        const auctions = res.data.auctions
        const { count, pageCount } = res.data
        commit("setAuctions", auctions)
        commit("setPagination", { count, pageCount })
        return state.auctions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchAuctionById({ commit, state }, slug) {
    await this.$axios
      .get(`/auctions/${slug}`)
      .then((res) => {
        const auction = res.data
        commit("setAuction", auction)
        return state.auction
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchAllArtworkData({ commit, state }) {
    await this.$axios
      .get("/auctions/artworks")
      .then((res) => {
        const artworkData = res.data
        commit("setArtworkData", artworkData)
        return state.artworkData
      })
      .catch((error) => Promise.reject(error))
  },

  addAuction({ commit }, auction) {
    const createdAuction = {
      ...auction,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/auctions`, createdAuction)
      .then((res) => {
        const newAuction = { ...createdAuction, id: res.data.id }
        commit("addAuction", newAuction)
        commit("setAuction", newAuction)
      })
      .catch((error) => {
        throw error
      })
  },

  async editAuction({ commit }, editedAuction) {
    try {
      const obj = {
        ...editedAuction,
        eventStartDate: editedAuction.utcStartTime,
        eventEndDate: editedAuction.utcEndTime,
        submissionDeadline: editedAuction.utcSubmissionDeadline,
        notificationDate: editedAuction.utcNotificationDate,
      }
      await this.$axios.patch(`/auctions/${editedAuction.id}`, obj)
      commit("setAuction", { ...editedAuction })
    } catch (error) {
      return Promise.reject(error)
    }
  },
  async deleteAuction({ commit }, deletedAuction) {
    try {
      await this.$axios.$delete(`/auctions/${deletedAuction.id}`)
      commit("removeAuction", deletedAuction)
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
      const thumbUrl = cmsResizeResponse.data.imageUrl

      const featureResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 600,
        width: 800,
        overwrite: true,
      })
      const featureImageUrl = featureResizeResponse.data.imageUrl
      const editPayload = { thumbUrl, featureImageUrl, imageUrl }
      await this.$axios.$patch(`/auctions/${state.auction.id}`, editPayload)
      commit("setImageUrls", editPayload)

      return editPayload
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setAuctions(state, auctions) {
    state.auctions = auctions
  },

  setAuction(state, auction) {
    state.auction = auction
    if (auction.artworks) state.auction.artworks = JSON.parse(JSON.stringify(auction.artworks))
    else state.auction.artworks = []
  },

  addAuction(state, auction) {
    state.auctions.push(auction)
  },

  removeAuction(state, auction) {
    state.auctions = state.auctions.filter((a) => a.id !== auction.id)
  },

  setArtworkData(state, artworkData) {
    state.artworkData = artworkData
  },

  setImageUrls(state, payload) {
    state.auction.featureImageUrl = payload.featureImageUrl
    state.auction.thumbUrl = payload.thumbUrl
    state.auction.imageUrl = payload.imageUrl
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
  getAllAuctions(state) {
    return state.auctions
  },
  getAuction(state) {
    return state.auction
  },
  getCurrentPage(state) {
    return state.pagination.pageNum
  },
  getArtworkData(state) {
    return state.artworkData
  },
}
