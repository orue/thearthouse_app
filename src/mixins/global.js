export default {
  name: "global",
  methods: {
    hello() {
      return "hi"
    },
    IsEmptyObject(obj) {
      return Object.keys(obj).length === 0
    },
  },
}
