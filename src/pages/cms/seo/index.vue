<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margin">
        <div class="card">
          <div class="card-body">
            <div class="d-lg-flex justify-content-start">
              <div class="cms-artits-title">
                <h3 class="mt-3 mt-lg-0">SEO Settings</h3>
              </div>
            </div>
            <hr />
            <b-form>
              <b-tabs class="mt-3" :lazy="true">
                <b-tab active>
                  <template slot="title"><i class="ti-eye" />Home Page</template>
                  <TextControl v-model="homePage" />
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Artists</template>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Exhibitions</template>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Auctions</template>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Press</template>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />Submissions</template>
                </b-tab>
                <b-tab>
                  <template slot="title"><i class="ti-eye" />About</template>
                </b-tab>
              </b-tabs>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import TextControl from "@/components/UI/TextControl"

export default {
  layout: "dashboard",
  components: { TextControl },
  data() {
    return {
      homePage: "",
    }
  },
}
</script>

<style lang="scss" scoped></style>
