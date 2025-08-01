<template>
  <div class="container">
    <div class="sidebar ms-0" :class="{ 'active-collapse': isNavbarOpen }">
      <button
        class="btn navbar-toggler d-block d-md-none mb-3"
        :class="{ 'navbar-toggler-active': isNavbarOpen }"
        type="button"
        @click.stop="isNavbarOpen = !isNavbarOpen"
      >
        <OpenIcon />
      </button>
      <div
        class="collapse navbar-collapse d-none d-md-block"
        id="collapsibleNavbar"
        :class="{ show: !isNavbarOpen }"
        v-click-outside="externalClick"
      >
        <button
          class="btn me-auto d-block d-md-none mb-3 ms-5"
          :class="{ 'navbar-toggler-active': isNavbarOpen }"
          type="button"
          @click="isNavbarOpen = !isNavbarOpen"
        >
          <CloseIcon />
        </button>
        <a
          v-for="(item, i) of navBar"
          :key="i"
          :href="item.href"
          class="nav-link text-white op-70"
          ref="link"
          @click="handleItemClick(i)"
          :class="{ active: i === activeItemScroll }"
        >
          <component :is="item.icon" class="icon" />
          <span class="ms-4 d-block d-md-none">{{ item.name }}</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import DashboardIcon from "@/assets/images/icons/dashbaord.svg?inline";
import PortfolioIcon from "@/assets/images/icons/portfolio.svg?inline";
import TransactionIcon from "@/assets/images/icons/transaction.svg?inline";
import CloseIcon from "@/assets/images/icons/close-sidebar.svg?inline";
import OpenIcon from "@/assets/images/icons/open-sidebar.svg?inline";

export default {
  components: {
    DashboardIcon,
    PortfolioIcon,
    TransactionIcon,
    CloseIcon,
    OpenIcon,
  },
  props: {
    activeItem: {
      type: Number,
      require: true,
    },
  },
  data() {
    return {
      activeItemScroll: null,
      isNavbarOpen: false,

      navBar: [
        {
          name: "Dashboard",
          icon: DashboardIcon,
          href: "#dashboard",
        },

        {
          name: "Portfolio",
          icon: PortfolioIcon,
          href: "#portfolio",
        },

        {
          name: "My Transaction History",
          icon: TransactionIcon,
          href: "#transaction",
        },
      ],
    };
  },
  watch: {
    activeItem(newVal) {
      this.activeItemScroll = newVal;
    },
  },

  mounted() {
    this.activeItemScroll = this.activeItem;
  },

  methods: {
    handleItemClick(item) {
      this.activeItemScroll = item;
      this.externalClick();
    },

    externalClick() {
      if (window.innerWidth <= 768 && this.isNavbarOpen) {
        this.isNavbarOpen = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  z-index: 9999;
  padding-top: 0;
  top: 0;
  left: 0;
  overflow-x: hidden;
  margin-bottom: 55px;

  @include media-breakpoint-up(md) {
    width: 145px;
    position: fixed;
    margin-bottom: 0;
    padding-top: 175px;
  }

  .home-page {
    margin-bottom: 52px;
  }

  .active {
    color: #fff !important;
    background: rgba(#fff, 0.07);
    border-color: $primary !important;
    opacity: 1 !important;
    & path {
      stroke: $primary;
    }
    & g {
      opacity: 1;
    }
  }

  .nav-link {
    display: flex;
    align-items: center;
    padding: 20px 13px 20px 40px;
    margin-bottom: 30px;
    width: 95%;
    font-size: 20px;
    border-radius: 0 34px 34px 0;
    border-left: 8px solid transparent;
    clear: both;
    overflow: hidden;
    white-space: nowrap;

    @include media-breakpoint-up(md) {
      padding: 20px 13px;
      border-radius: 0 20px 20px 0;
      width: 50%;
    }
    @include media-breakpoint-up(xxxl) {
      padding: 35px;
      width: 100%;
    }

    & .icon {
      width: 28px;
      height: 28px;
      @include media-breakpoint-up(md) {
        width: 32px;
        height: 32px;
      }
    }

    &:hover {
      color: #fff !important;
      background: rgba(#fff, 0.07);
      opacity: 1 !important;
      & path {
        stroke: $primary;
      }
      & g {
        opacity: 1;
      }
    }
  }
}
.navbar {
  &-toggler {
    position: relative;
    outline: 0 !important;
    width: 25px;
    height: 25px;
    padding: 0;
  }
  &-collapse {
    overflow: auto;
    display: flex !important;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    bottom: 0;
    padding-top: 139px;
    background-color: $body-bg;
    height: 100%;
    z-index: 1;
    transition: 0.5s;
    @include media-breakpoint-up(md) {
      left: -37px;
    }

    &::after {
      position: absolute;
      content: "";
      top: 0;
      right: 0;
      width: 1px;
      height: 100%;
      background-color: #73787d4d;
      @include media-breakpoint-up(md) {
        width: 0;
      }
    }

    @include media-breakpoint-up(sm) {
      width: 60%;
    }
    @include media-breakpoint-up(md) {
      width: 145px;
      position: fixed;
      margin-bottom: 0;
      padding-top: 175px;
      background: none;
    }

    &.show {
      left: -100%;
      @include media-breakpoint-up(md) {
        left: -38px;
      }
      @include media-breakpoint-up(xxxl) {
        left: 0;
      }
    }
  }
}
.active-collapse {
  width: 100vw;
  height: 100vh;
  position: fixed;
  background: #0000004d;
}
</style>
