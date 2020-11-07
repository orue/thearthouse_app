export const state = () => ({
  artworks: [],
  artwork: {},
  artist: {},
  artworkPreviewData: [],
  walls: [],
  wall: {},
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
    await this.$axios
      .get(url)
      .then((res) => {
        const artworks = res.data
        commit("setArtworkPreviewData", artworks)
        return state.artworks
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtworkBySlug({ commit }, { artistSlug, artworkSlug }) {
    const url = `/artists/${artistSlug}/artworks/${artworkSlug}`
    await this.$axios
      .get(url)
      .then((res) => {
        const artwork = res.data
        commit("setArtwork", artwork)
        commit("setArtist", artwork.artist)
        return state.artwork
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchWalls({ commit }) {
    await this.$axios
      .get("/resources/artworks/walls")
      .then((res) => {
        const walls = res.data
        commit("setWalls", walls)
        const defaultWall = walls.find((w) => w.name === "default")
        commit("setWall", defaultWall)
        return state.walls
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  async order({ commit, state }, { userId }) {
    try {
      const orderResponse = await this.$axios.post(
        `/artists/${state.artwork.artist.slug}/artworks/${state.artwork.id}/order`
      )
      const order = orderResponse.data
      commit("order", { order, userId })
      return order
    } catch (error) {
      console.error(error)
      return Promise.reject(error.response.data)
    }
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

  async saveImageOnWall(ctx, { artworkImageOnScreen, wallImage, targetImageUrl }) {
    try {
      // note: these multipliers should be the same, otherwise the aspect ratio would be messed up
      const widthMultiplier = wallImage.absoluteWidth / wallImage.widthOnScreen
      const heightMultiplier = wallImage.absoluteHeight / wallImage.heightOnScreen
      // console.log({ widthMultiplier, heightMultiplier })

      // "relative" coordinates (relative to the full wall image)
      const artworkImage = {
        imageUrl: artworkImageOnScreen.imageUrl,
        width: Math.floor(artworkImageOnScreen.width * heightMultiplier),
        height: Math.floor(artworkImageOnScreen.height * heightMultiplier),
        X: Math.floor(artworkImageOnScreen.x * heightMultiplier),
        Y: Math.floor(artworkImageOnScreen.y * heightMultiplier),
        clip: {
          left: Math.floor(artworkImageOnScreen.clip.left * heightMultiplier),
          top: Math.floor(artworkImageOnScreen.clip.top * heightMultiplier),
          right: Math.floor(artworkImageOnScreen.clip.right * heightMultiplier),
          bottom: Math.floor(artworkImageOnScreen.clip.bottom * heightMultiplier),
        },
      }

      const response = await this.$axios.post("/images/viewingRoom", { artworkImage, wallImage, targetImageUrl })
      const imageUrl = response.data
      return imageUrl
    } catch (error) {
      console.error(error)
      Promise.reject(error)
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

  setWalls(state, walls) {
    state.walls = walls
  },

  setWall(state, wall) {
    state.wall = wall
  },

  order(state, { order, userId }) {
    // if (state.artwork.cartUserId) {
    //   throw new Error("This artwork is already pending purchase")
    // }
    state.artwork.order = order
    state.artwork.cartUserId = userId
  },
}
