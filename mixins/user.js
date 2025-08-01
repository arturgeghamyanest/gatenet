import { mapGetters, mapActions, mapMutations } from "vuex";

export default {
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },

  data() {
    return {
      userTimer: null,
      loginTimer: null,
      accountsTimer: null,
      accounts: [],
    };
  },

  methods: {
    ...mapActions({
      login: "auth/login",
      _loadUserData: "user/loadData",
    }),

    ...mapMutations({
      logout: "auth/LOGOUT",
      userSetData: "user/SET_DATA"
    }),

    async __loadUserData() {
      if (this.address) {
        await this.login();
        await this._loadUserData();

        clearTimeout(this.userTimer);

        this.userTimer = setTimeout(this.__loadUserData, 1000);
      }
    },

    async getAccounts() {
      this.accounts = await this.$web3().eth.getAccounts();
      clearTimeout(this.accountsTimer);
      this.accountsTimer = setTimeout(this.getAccounts, 1000);
    },
  },

  watch: {
    address(to) {
      if (to) {
        clearTimeout(this.userTimer);
        this.__loadUserData();
      }
    },
    accounts(data) {
      if (!data.length) {
        this.logout();
        this.userSetData({ id: null });

        this.$localForage.removeItem("provider");
      }
    },
  },

  async mounted() {
    await this.getAccounts();

    if (this.accounts.length) {
      try {
        if (!this.address) {
          const provider = await this.$localForage.getItem("provider");
          this.loginTimer = setInterval(() => {
            if (this.$ethereum()) {
              if (["injected", "walletlink"].includes(provider)) {
                this.$setWeb3Provider(provider);
                this.login()
                  .catch((err) => {
                    console.error(err);
                    return this.$localForage.removeItem("provider");
                  });
              }
              clearInterval(this.loginTimer);
            }
          }, 3000);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      this.$localForage.removeItem("provider");
    }

    await this.__loadUserData();
  },

  destroyed() {
    clearTimeout(this.userTimer);
    clearInterval(this.loginTimer);
    clearTimeout(this.accountsTimer);
  },
};
