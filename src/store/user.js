export const state = () => ({
  user: {},
  reservation: {},
})

export const actions = {
  async fetchUser({ commit, state }, userId) {
    try {
      const response = await this.$axios.get(`/users/${userId}`)
      commit("setUser", response.data)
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
  async updateUser({ commit, rootState }, user) {
    try {
      const attributesToWrite = ["firstName", "lastName"]
      const authUser = rootState["auth/user"]
      if (user.email !== authUser.email) {
        // todo: send an email verification link
      }
      const filteredUser = { firstName: user.firstName, lastName: user.lastName }
      await this.$axios.patch(`/users/${state.user.id}`, filteredUser)
    } catch (error) {
      Promise.reject(error)
    }
  },
  async fetchCart({ commit, state }) {
    if (!state.user) return Promise.reject("no state.user")

    try {
      const reservation = await this.$axios.get(`/users/${state.user.id}/cart`)
      commit("reserveItem", reservation.data)
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setUser(state, user) {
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
  saveArtwork(state, artworkUrl) {
    if (!state.user.savedArtworkUrls) state.user.savedArtworkUrls = []
    state.user.savedArtworkUrls.push(artworkUrl)
  },
  unsaveArtwork(state, artworkUrl) {
    if (!state.user.savedArtworkUrls) state.user.savedArtworkUrls = []
    state.user.savedArtworkUrls = state.user.savedArtworkUrls.filter((a) => a != artworkUrl)
  },
  async reserveItem(state, reservation) {
    state.reservation = reservation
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
}
