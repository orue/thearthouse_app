export const state = () => ({
  artists: {
    gender: ["", "female", "male", "non-binary"],
  },
  artworks: {
    medium: [
      "Painting",
      "Sculpture",
      "Photography",
      "Print",
      "Drawing, Collage, Other Work on Paper",
      "Mixed Media",
      "Performance Art",
      "Installation",
      "Video, Film, Animation",
      "Architecture",
      "Fashion Design and Wearable Art",
      "Jewelry",
      "Design, Decorative Art",
      "Textile Arts",
      "Posters",
      "Books and Portfolios",
      "Other",
    ],
    classification: [
      "",
      "Unique",
      "Limited Edition",
      "Made to Order",
      "Reproduction",
      "Editioned, Multiple",
      "Non Editioned, Multiple",
      "Ephemera",
    ],
  },
  press: {
    categories: ["", "Review", "Press Release", "Exhibition", "Interview", "Studio Visit", "Featured Article"],
  },
})

export const getters = {
  categories(state) {
    return state.press.categories
  },
  gender(state) {
    return state.artists.gender
  },
  classification(state) {
    return state.artworks.classification
  },
  medium(state) {
    return state.artworks.medium
  },
}
