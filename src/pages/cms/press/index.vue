<template>
  <section class="tables">
    <div class="row">
      <div class="col-lg-12 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">Press releases</h4>
            <b-table
              id="table-list"
              :items="items"
              responsive
              :per-page="perPage"
              :current-page="currentPage"
              :fields="fields"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
            >
              <template v-slot:cell(status)="data">
                <span v-html="data.value"></span>
              </template>
              <template v-slot:cell(action)="data">
                <span v-html="data.value"></span>
              </template>
            </b-table>
            <b-pagination
              v-model="currentPage"
              :total-rows="rows"
              :per-page="perPage"
              aria-controls="table-list"
              align="right"
            ></b-pagination>
          </div>
        </div>
      </div>
    </div>
    <div></div>
  </section>
</template>

<script>
export default {
  layout: 'dashboard',
  data: function() {
    return {
      sortBy: 'publishedDate',
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: 'title', sortable: false },
        { key: 'publishedDate', sortable: true },
        { key: 'Author', sortable: true },
        { key: 'status', sortable: true },
        { key: 'action', sortable: false }
      ],
      items: [
        {
          title: 'A - Lorem Ipsum is simply dummy text',
          publishedDate: '25/09/2018',
          Author: 'Carlos',
          status: '<label class="badge badge-info">Published</label>',
          action:
            '<button class="btn btn-outline-primary px-4 py-1"><i class="ti-eye text-primary mr-2"></i>View</button>'
        },
        {
          title: 'B - Lorem Ipsum is simply dummy text',
          publishedDate: '25/09/2017',
          Author: 'Mike',
          status: '<label class="badge badge-warning">Draft</label>',
          action:
            '<button class="btn btn-outline-primary px-4 py-1"><i class="ti-eye text-primary mr-2"></i>View</button>'
        },
        {
          title: 'C - Lorem Ipsum is simply dummy text',
          publishedDate: '25/09/2020',
          Author: 'Rebecca',
          status: '<label class="badge badge-info">Published</label>',
          action:
            '<button class="btn btn-outline-primary px-4 py-1"><i class="ti-eye text-primary mr-2"></i>View</button>'
        }
      ]
    }
  },
  computed: {
    rows() {
      return this.items.length
    }
  }
}
</script>
