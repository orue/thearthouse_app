export const state = () => ({
  walls: [],
  wall: {},
  artwork: {},
})

export const actions = {
  async fetchWalls({ commit, state }) {
    await this.$axios
      .get("/resources/artworks/walls")
      .then((res) => {
        const walls = res.data
        commit("setWalls", walls)

        if (state.wall.name == undefined) {
          const defaultWall = walls.find((w) => w.name === "default")
          commit("setWall", defaultWall)
        }

        return state.walls
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  async setWall({ commit, state }, { imageUrl, height, width }) {
    try {
      const response = await this.$axios.post("/resources/walls", { imageUrl, height, width })
      const wall = response.data
      commit("setWall", wall)
      return wall
    } catch (error) {
      console.error(error)
    }
  },

  async selectWall({ commit, state }, wall) {
    try {
      commit("setWall", wall)
    } catch (error) {
      console.error(error)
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
  setWalls(state, walls) {
    state.walls = walls
  },

  setWall(state, wall) {
    state.wall = wall
  },
}
