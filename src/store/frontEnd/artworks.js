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

  async saveImageOnWall(ctx, { artworkImage, wallImage, targetImageUrl }) {
    try {
      console.log({ artworkImage, wallImage })

      // note: these multipliers should be the same, otherwise the aspect ratio would be messed up
      const widthMultiplier = wallImage.absoluteWidth / wallImage.relativeWidth
      const heightMultiplier = wallImage.absoluteHeight / wallImage.relativeHeight
      // console.log({ widthMultiplier, heightMultiplier })

      artworkImage.relativeWidth = artworkImage.relativeClip.right - artworkImage.relativeClip.left
      artworkImage.relativeHeight = artworkImage.relativeClip.bottom - artworkImage.relativeClip.top

      artworkImage.absoluteWidth = Math.floor(artworkImage.relativeWidth * heightMultiplier)
      artworkImage.absoluteHeight = Math.floor(artworkImage.relativeHeight * heightMultiplier)

      artworkImage.absoluteX = Math.floor(artworkImage.relativeX * heightMultiplier)
      artworkImage.absoluteY = Math.floor(artworkImage.relativeY * heightMultiplier)

      artworkImage.absoluteClip = {
        left: Math.floor(artworkImage.relativeClip.left * heightMultiplier),
        top: Math.floor(artworkImage.relativeClip.top * heightMultiplier),
        right: Math.floor(artworkImage.relativeClip.right * heightMultiplier),
        bottom: Math.floor(artworkImage.relativeClip.bottom * heightMultiplier),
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
}
