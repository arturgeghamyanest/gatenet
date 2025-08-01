// export const state = () => {
//   return {
//     balance: 0,
//     tokenBalance: 0,
//   };
// };

// export const mutations = {
//   SET_DATA(state, data) {
//     for (const key in data) {
//       state[key] = data[key];
//     }
//   },
// };

// export const actions = {
//   async loadData({ commit, rootState }) {
//     try {
//       // loadUserBalance
//       const balance = Number(
//         this.$web3().utils.fromWei(
//           await this.$web3().eth.getBalance(rootState.auth.address),
//           "ether"
//         )
//       );

//       // const tokenBalance = Number(
//       //   this.$web3().utils.fromWei(
//       //     await this.$getContract("staking")
//       //       .methods.balanceOf(rootState.auth.address)
//       //       .call(),
//       //     "ether"
//       //   )
//       // );

//       commit("SET_DATA", {
//         balance,
//         // tokenBalance,
//       });
//     } catch (err) {
//       console.error(err);
//     }
//   },
// };

// export const getters = {
//   data: (state) => state,
//   balance: ({ balance }) => balance,
//   tokenBalance: ({ tokenBalance }) => tokenBalance,
// };
