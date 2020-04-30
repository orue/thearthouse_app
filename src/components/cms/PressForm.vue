<template>
  <section class="form">
    <div class="row">
      <div class="col-md-6 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">
              Press
            </h4>
            <b-form class="forms-sample" @submit.prevent="submit">
              <b-form-group label="Title" label-for="title">
                <b-form-input
                  id="title"
                  ref="title"
                  v-validate="{ required: true }"
                  size="sm"
                  name="pressItem[title]"
                  type="text"
                  data-vv-delay="500"
                  placeholder="Enter title here"
                  :value="pressItem.title"
                  @input="mergepressItem({ title: $event })"
                />
                <b-form-invalid-feedback>{{ "forms.errors.required" }}</b-form-invalid-feedback>
              </b-form-group>
              <b-form-group horizontal label="Category">
                <b-form-select :options="Category" placeholder="Select Gender" />
              </b-form-group>
              <b-form-group label="Featured images" label-for="input8">
                <b-form-file id="inpu8" v-model="file" :state="Boolean(file)" placeholder="Choose a file..." />
              </b-form-group>
              <b-form-group>
                <b-form-textarea id="input10" placeholder="Message" :rows="20" :max-rows="6" />
              </b-form-group>
              <b-form-group label="Author" label-for="input5">
                <b-form-input id="input5" type="text" placeholder="Name" size="sm" />
              </b-form-group>
              <b-btn type="submit" variant="success" class="mr-2">
                {{ isUpdate() ? "update" : "save" }}
              </b-btn>
              <b-btn variant="light" :to="'/cms/press'">
                Cancel
              </b-btn>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mapMutations, mapState } from "vuex"

export default {
  name: "PressForm",

  data() {
    return {
      Category: [
        { value: "a", text: "Press Release" },
        { value: "b", text: "Review" },
      ],
    }
  },

  computed: {
    ...mapState("press", ["pressItem"]),
  },
  methods: {
    ...mapMutations({ mergepressItem: "press/mergePressItems" }),
    isUpdate() {
      return this.pressItem && this.pressItem.id ? true : false
    },
    submit() {
      let action = "press/" + (this.isUpdate() ? "update" : "create")
      console.log(action)
      this.$validator.validateAll().then((result) => {
        if (result) {
          this.$store
            .dispatch(action, this.mergepressItem)
            .then((resp) => {
              let msg = resp.data.title + " " + "car." + this.isUpdate() ? "updated" : "created"
              this.$notify({ text: msg, type: "success", group: "alerts" })
              this.$router.push("/cms/press")
            })
            .catch((resp) => {
              this.$notify({ text: "forms.errors.standard", type: "warning", group: "alerts" })
            })
        } else {
          this.$notify({ text: "forms.errors.invalid", type: "warning", group: "alerts" })
        }
      })
    },
  },
}
</script>
