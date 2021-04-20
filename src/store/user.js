export const state = () => ({
  user: {},
  order: {},
  userWall: {},
})

export const actions = {
  async fetchUser({ commit, dispatch }, userId) {
    try {
      const userResponse = await this.$axios.get(`/users/${userId}`)
      commit("setUser", userResponse.data)
      commit("setUserWall", userResponse.data.wall)
      await dispatch("fetchCart", userId)
    } catch (error) {
      Promise.reject(error)
    }
  },

  async followArtist({ commit, state }, { artistSlug, follow }) {
    try {
      const payload = {}
      payload[artistSlug] = follow
      await this.$axios.patch(`/users/${state.user.id}/artists/follow`, payload)
      if (follow) commit("followArtist", artistSlug)
      else commit("unfollowArtist", artistSlug)
    } catch (error) {
      Promise.reject(error)
    }
  },
  async followEvent({ commit, state }, { eventType, eventUrl, follow }) {
    try {
      const payload = {}
      payload[eventUrl] = follow

      await this.$axios.patch(`/users/${state.user.id}/events/follow`, payload)
      if (follow) commit("followEvent", { eventType, eventUrl })
      else commit("unfollowEvent", { eventType, eventUrl })
    } catch (error) {
      Promise.reject(error)
    }
  },
  async favoriteArtwork({ commit, state }, { artworkUrl, favorite }) {
    try {
      const payload = {}
      payload[artworkUrl] = favorite
      await this.$axios.patch(`/users/${state.user.id}/artworks/favorite`, payload)
      if (favorite) commit("saveArtwork", artworkUrl)
      else commit("unsaveArtwork", artworkUrl)
    } catch (error) {
      Promise.reject(error)
    }
  },
  async updateUser({ commit, state, rootState }, user) {
    try {
      const authUser = rootState.auth.user
      if (user.email !== authUser.email) {
        // todo: send an email verification link
      }
      const filteredUser = { name: user.name }
      await this.$axios.patch(`/users/${state.user.id}`, filteredUser)
    } catch (error) {
      console.error(error.message)
      Promise.reject(error)
    }
  },
  async fetchCart({ commit, state }) {
    if (state.user === {} || state.user === undefined) return Promise.reject("no state.user")

    try {
      const order = await this.$axios.get(`/users/${state.user.id}/cart`)
      commit("setOrder", order.data)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async fetchOrder({ commit, state }, orderId) {
    if (state.user === {} || state.user === undefined) return Promise.reject("no state.user")

    try {
      const url = `/orders/${orderId}`
      const order = await this.$axios.get(url)
      commit("setOrder", order.data)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async emptyCart({ commit, state }) {
    if (state.user === {} || state.user === undefined) return Promise.reject("no state.user")

    try {
      await this.$axios.delete("/users/cart")
      commit("setOrder", {})
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async order({ commit, state }, { artwork }) {
    try {
      const url = `/artists/${artwork.artist.slug}/artworks/${artwork.id}/order`
      const payload = { shippingMethod: "domesticShipping" }
      const orderResponse = await this.$axios.post(url, payload)
      const order = orderResponse.data
      commit("setOrder", order)
      return order
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async updateShippingMethod({ commit, state }, { orderId, artwork, shippingMethod }) {
    try {
      const url = `/artists/${artwork.artistSlug}/artworks/${artwork.id}/shippingMethod`
      const orderResponse = await this.$axios.post(url, { orderId, shippingMethod })
      const order = orderResponse.data
      commit("setOrder", order)
      return order
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async completeOrder({ commit }, { stripeResult, order, shippingAddress, billingAddress, phone, email }) {
    try {
      order.shippingAddress = shippingAddress
      order.billingAddress = billingAddress
      order.phone = phone
      order.email = email
      const artwork = order.artwork
      const url = `/artists/${artwork.artistSlug}/artworks/${artwork.id}/completeOrder`
      const payload = { order, stripeResult }
      const orderResponse = await this.$axios.post(url, payload)
      const completedOrder = orderResponse.data
      commit("setOrder", completedOrder)
      return completedOrder
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async setWall({ commit, state }, { imageUrl, height, width }) {
    try {
      const response = await this.$axios.post("/resources/walls", { imageUrl, height, width })
      const wall = response.data
      commit("setUserWall", wall)
      return wall
    } catch (error) {
      console.error(error)
    }
  },

  async selectWall({ commit, state }, wall) {
    try {
      commit("setUserWall", wall)
      return wall
    } catch (error) {
      console.error(error)
    }
  },

  async deleteUserWall({ commit, state }) {
    try {
      await this.$axios.delete("/resources/walls")
      commit("deleteUserWall")
      return {}
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async fetchCompletedOrder({ commit, state }) {
    try {
      const order = require("./testCompletedOrder.json")
      commit("setOrder", order)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async contactGallery({ commit, state }, { form, artistId, sourcePage }) {
    try {
      const contactResponse = await this.$axios.post("/contactGallery", { ...form, artistId, sourcePage })
      const contact = contactResponse.data
      return contact
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },
}

function getEventListName(eventType) {
  return `savedEventUrls`
}

export const mutations = {
  setUser(state, user) {
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    user.timezone = userTimezone
    state.user = user
  },
  followArtist(state, artistSlug) {
    if (!state.user.savedArtistSlugs) state.user.savedArtistSlugs = []
    state.user.savedArtistSlugs.push(artistSlug)
  },
  unfollowArtist(state, artistSlug) {
    if (!state.user.savedArtistSlugs) state.user.savedArtistSlugs = []
    state.user.savedArtistSlugs = state.user.savedArtistSlugs.filter((a) => a !== artistSlug)
  },
  followEvent(state, { eventType, eventUrl }) {
    const eventListName = getEventListName(eventType)
    if (!state.user[eventListName]) state.user[eventListName] = []
    state.user[eventListName].push(eventUrl)
  },
  unfollowEvent(state, { eventType, eventUrl }) {
    const eventListName = getEventListName(eventType)
    if (!state.user[eventListName]) state.user[eventListName] = []
    state.user[eventListName] = state.user[eventListName].filter((a) => a !== eventUrl)
  },
  saveArtwork(state, artworkUrl) {
    if (!state.user.savedArtworkUrls) state.user.savedArtworkUrls = []
    state.user.savedArtworkUrls.push(artworkUrl)
  },
  unsaveArtwork(state, artworkUrl) {
    if (!state.user.savedArtworkUrls) state.user.savedArtworkUrls = []
    state.user.savedArtworkUrls = state.user.savedArtworkUrls.filter((a) => a != artworkUrl)
  },
  setOrder(state, order) {
    state.order = order
  },
  deleteUserWall(state) {
    state.user.wall = {}
    state.userWall = {}
  },
  setUserWall(state, wall) {
    state.user.wall = wall
    state.userWall = wall
  },
}

export const getters = {
  savedArtworks(state) {
    return state.user.savedArtworks
  },
  savedArtists(state) {
    return state.user.savedArtists
  },
  savedArtistSlugs(state) {
    return state.user.savedArtistSlugs
  },
  savedArtworkUrls(state) {
    return state.user.savedArtworkUrls
  },
  itemsInCart(state) {
    return state.order.artwork && state.order.artwork.id ? 1 : 0
  },
  order(state) {
    return state.order
  },
  userWall(state) {
    return state.userWall || {}
  },
}
