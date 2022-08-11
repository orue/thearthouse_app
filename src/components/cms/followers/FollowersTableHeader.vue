<template>
  <div class="row">
    <div class="col-md-12 grid-margin">
      <div class="row">
        <div class="col-12 col-xl-5 mb-4 mb-xl-0">
          <h3 class="font-weight-bold">
            {{ title }}
          </h3>
        </div>
        <div class="col-12 col-xl-7">
          <div class="d-flex align-items-center justify-content-between flex-wrap">
            <div class="border-right pr-4 mb-3 mb-xl-0" />
            <div class="mb-3 mb-xl-0">
              <b-btn class="btn btn-warning rounded-0 text-white" @click="ExportFollowers">
                <span>
                  {{ buttonText }}
                </span>
                <i class="far fa-plus-square" />
              </b-btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FollowersTableHeader",
  props: {
    title: { type: String, required: true },
    buttonText: { type: String, required: true },
    itemType: { type: String, required: true },
  },
  computed: {
    exportPayload() {
      const payload = {}
      const payloadKey = this.itemType.toLowerCase() + "Urls"
      payload[payloadKey] = []
      return payload
    },
  },
  methods: {
    ExportFollowers() {
      this.$emit("ExportFollowers", this.exportPayload)
    },
  },
}
</script>

<style lang="scss" scoped></style>
