export const selectFavouritesItems = (state) =>
  state.favourites.items;

export const selectFavouritesCount = (state) =>
  state.favourites.items.length;