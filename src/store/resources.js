const _ = require("Lodash")

export const state = () => ({
  artists: {
    gender: ["", "female", "male", "non-binary"],
  },
  artworks: {
    medium: [
      "",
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
    categories: {
      "Medium and Techniques (9)": [
        "Collage",
        "Illustration",
        "East Asian Ink-and-Wash Painting",
        "Drawing",
        "Printed Matter",
        "Watercolor",
        "Pastel",
        "Study",
        "Digital Painting and Drawing",
      ],
      "Styles and Movements (15)": [
        "Outsider Art",
        "Contemporary Academic Realism",
        "Abstract Art",
        "Abstract versus Figurative Art",
        "Graffiti and Street Art",
        "Figurative Art",
        "Pop and Contemporary Pop",
        "Minimalism and Contemporary Minimalist",
        "Feminist Art and Contemporary Feminist",
        "Hyperrealism and Photorealism",
        "Geometric Abstraction",
        "Faux Naïf",
        "Gestural Abstraction",
        "Surrealistic",
        "Impressionism and Contemporary Impressionist",
      ],
      "Subject Matter (22)": [
        "Human Figure",
        "Portrait",
        "Still Life",
        "Nude",
        "Representations of Architecture",
        "Flora",
        "Interiors",
        "Animals",
        "Food",
        "Sports/Athletics",
        "Representations of Everyday Objects",
        "Mythology and Religion",
        "Text",
        "Cultural Commentary",
        "Outer Space",
        "Modes of Transportation",
        "Machines",
        "Science",
        "Technology",
        "Skyscapes",
        "Landscapes and Waterscapes",
        "Cityscapes and City Scenes",
        "Visual Qualities (8)",
        "Bright and Vivid Colors",
        "Patterns",
        "Striped",
        "Grid",
        "Pastel Colors",
        "Black and White",
        "Dark Colors",
        "Earth Tones",
      ],
    },
    salesFlagOptions: ["", "For Sale", "Auction", "Sold"],
  },
  press: {
    categories: [
      "",
      "Review",
      "Press Release",
      "Exhibition",
      "Interview",
      "Studio Visit",
      "Featured Article",
      "Books and Catalogs",
    ],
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
  salesFlagOptions(state) {
    return state.artworks.salesFlagOptions
  },
  artworkCategories(state) {
    const lists = _.values(state.artworks.categories)
    return [].concat.apply([], lists)
  },
}
