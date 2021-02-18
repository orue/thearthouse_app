export const state = () => ({
  artworks: [],
  artwork: {},
  artist: {},
  artworkPreviewData: [],
})

export const actions = {
  async fetchArtworks({ commit, state }, artistSlug) {
    const url = `/artists/${artistSlug}/artworks`
    await this.$axios
      .get(url)
      .then((res) => {
        const artworks = res.data
        commit("setArtworks", artworks)
        return state.artworks
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchViewingRoomData({ commit, state }, artistSlug) {
    const url = `/artists/${artistSlug}/artworks/viewingRoom`
    console.log({ url })
    await this.$axios
      .get(url)
      .then((res) => {
        const artworks = res.data
        commit("setArtworkPreviewData", artworks)
        return state.artworks
      })
      .catch((error) => {
        console.error(error)
        return Promise.reject(error)
      })
  },

  async fetchArtworkBySlug({ commit }, { artistSlug, artworkSlug }) {
    const url = `/artists/${artistSlug}/artworks/${artworkSlug}`
    console.log({ url })
    await this.$axios
      .get(url)
      .then((res) => {
        const artwork = res.data
        commit("setArtwork", artwork)
        commit("setArtist", artwork.artist)
        return state.artwork
      })
      .catch((error) => {
        console.error(error)
        return Promise.reject(error)
      })
  },

  async placeBid({ commit, state }, { auctionId, bid }) {
    try {
      const payload = { auctionId, bid }
      const bidResponse = await this.$axios.post(
        `/artists/${state.artwork.artist.slug}/artworks/${state.artwork.id}/bid`,
        payload
      )
      const bidData = bidResponse.data
      return bidData
    } catch (error) {
      return Promise.reject(error.response.data)
    }
  },
}

export const mutations = {
  setArtworks(state, artworks) {
    state.artworks = artworks
  },

  setArtworkPreviewData(state, artworkPreviewData) {
    state.artworkPreviewData = artworkPreviewData
  },

  setArtwork(state, artwork) {
    state.artwork = { ...artwork }
  },

  setArtist(state, artist) {
    state.artist = { ...artist, url: `/artists/${artist.slug}` }
  },
}
