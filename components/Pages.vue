<template>
  <div>
    <div class="animate__animated animate__fadeInUp">
      <div class="container">
        <div class="row position-relative pt-lg-5">
          <div
            class="
              text-left
              d-lg-none d-block
              dropdown-toggle-close
              mb-4
              ms-3
              bg-transparent
              pt-3
            "
          >
            <button
              class="navbar-toggler d-flex align-items-baseline"
              type="button"
              @click.stop="handleNavBar"
            >
              <span class="top-block-text text-white">Content</span>
            </button>
          </div>
          <div class="col-8 col-lg-4">
            <div
              id="collapsibleNavbar"
              class="collapse navbar-collapse"
              :class="{ show: isContentOpen }"
            >
              <div
                v-click-outside="externalClick"
                class="h-100 service-scroll pe-4 pe-lg-0 w-custom"
              >
                <div id="navbar" class="navbar navbar-expand-lg p-0">
                  <ul
                    v-scroll-spy-active="{ class: 'font-regular-bold' }"
                    v-scroll-spy-link
                    class="p-lg-0 ps-3 w-100 pt-5 pe-lg-2 question"
                  >
                    <li
                      v-for="(item, index) in itemsContent"
                      :key="index"
                      class="title me-3"
                    >
                      <button
                        v-scroll-to="{
                          el: `#title${index}`,
                          container: '#service-text',
                        }"
                        class="btn text-white p-0 title-btn text-start"
                        @click="active"
                      >
                        {{ item.question }}
                      </button>
                      <div v-if="item.subquestion" class="mt-2">
                        <ul
                          v-scroll-spy-active="{ class: 'font-regular-bold' }"
                          v-scroll-spy-link
                          class="ps-4"
                        >
                          <li
                            v-for="(value, key) in item.subquestion"
                            :key="key"
                            class="title text-start"
                          >
                            <button
                              v-scroll-to="{
                                el: `#subtitle${index}${key}`,
                                container: '#service-text',
                              }"
                              class="btn text-white p-0 title-btn text-start"
                              @click="active"
                            >
                              {{ value }}
                            </button>
                          </li>
                        </ul>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-8 col-12">
            <ul
              id="service-text"
              v-scroll-spy
              class="ps-0 ps-lg-3 service-scroll position-relative"
            >
              <li v-for="(item, index) in items" :key="index">
                <div :id="`title${index}`" class="me-lg-0 me-3">
                  <p class="service-title font-regular-bold">
                    {{ item.question }}
                  </p>
                  <p
                    class="title"
                    :data-id="item.answer"
                    v-html="item.answer"
                  ></p>
                  <div v-if="item.table" class="mb-3">
                    <table class="table w-100 w-lg-75 m-auto">
                      <tbody>
                        <tr v-for="table in item.table" :key="table.id">
                          <td class="p-2" v-for="tableTitle in table" :key="tableTitle.id" v-html="tableTitle"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div v-if="item.subdescription" class="mt-2">
                  <ul class="ps-4">
                    <li
                      v-for="(value, key) in item.subdescription"
                      :id="`subtitle${index}${key}`"
                      :key="key"
                      class="title me-lg-0 me-3"
                    >
                      <p class="service-title font-regular-bold">
                        {{ value.question }}
                      </p>
                      <p class="title" v-html="value.answer"></p>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  props: {
    items: {
      type: Array,
      required: true,
    },
    itemsContent: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      isContentOpen: false,
    };
  },
  methods: {
    handleNavBar() {
      this.isContentOpen = !this.isContentOpen;
    },

    externalClick(e) {
      let classList = e.target.classList;
      if (
        !classList.contains("navbar-toggler") &&
        !classList.contains("navbar-toggler-img") &&
        !classList.contains("top-block-text")
      ) {
        this.isContentOpen = false;
      }
    },
    active() {
      this.isContentOpen = !this.isContentOpen;
    },
  },
};
</script>
<style lang="scss" scoped>
li {
  list-style: none;
}
.title {
  font-size: 14px;
  line-height: 21px;
  color: #fff;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
  margin-right: 0;
  @include media-breakpoint-up(lg) {
    margin-right: 69px;
  }
  &-btn {
    &:focus {
      box-shadow: none;
    }
    &:hover {
      text-decoration: underline;
    }
  }
}
.service {
  &-title {
    font-size: 16px;
    color: #fff;
    margin-bottom: 13px;
    letter-spacing: 0.5px;
  }
  &-scroll {
    overflow-y: scroll;
    height: 85vh;
    background: #1f2763;
  }
}
.dropdown-toggle-close {
  z-index: 99999;
  width: 66%;
}

.navbar {
  margin-bottom: 49px;
  z-index: 999;
  @include media-breakpoint-up(lg) {
    margin-bottom: 127px;
    background: none;
  }

  &-collapse {
    overflow: auto;
    display: flex !important;
    justify-content: start !important;
    position: absolute;
    left: -120%;
    right: 0;
    top: 0;
    bottom: 0;
    max-width: 75%;
    z-index: 9999;
    background: transparent;
    transition: 0.3s;
    transition-property: left, background-color;
    height: 100%;
    @include media-breakpoint-up(lg) {
      overflow: initial;
      flex-direction: row;
      position: static;
      background: none;
      padding-top: 0;
      height: 83%;
    }
    @include media-breakpoint-up(xs) {
      max-width: 100%;
    }
    &.show {
      transition: 0.3s;
      transition-property: left, background-color;
      left: 0;
      background: linear-gradient(to left, rgb(31 39 99 / 77%), #1f2763);

      @include media-breakpoint-up(lg) {
        background: none;
      }
    }
  }

  &-toggler {
    position: relative;
    outline: 0 !important;
    padding: 0;
    z-index: 999999;

    &-img {
      margin-top: 3px;
      margin-right: 5px;
    }

    &:focus {
      box-shadow: none;
    }
  }
}
.col-8 {
  position: static;
}
::-webkit-scrollbar {
  width: 3px;
}

::-webkit-scrollbar-track {
  background: #e5e5e5;
  opacity: 0.2;
  border-radius: 5px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(87.71deg, #674ba4 1.12%, #3f2771 96.12%);
  opacity: 0.4;
  border-radius: 5px;
}
header {
  .navbar {
    margin-bottom: 0 !important;
  }
}
.w-custom {
  width: 75%;
  @include media-breakpoint-up(lg) {
    width: 100%;
  }
}
.question {
  @include media-breakpoint-up(xl) {
    padding-left: 56px !important;
  }
}
.font {
  &-regular {
    &-bold {
      font-weight: 700;
      button {
        font-weight: 700;
      }
    }
  }
}
.table {
  border: 1px solid;
  tr {
    td {
      &:nth-child(2) {
        border: 1px solid;
      }
    }
  }
}
</style>
