/** Shared DOM ids that link each tab to its panel (aria-controls / aria-labelledby). */
export const tabId = (menuId: string) => menuId;
export const panelId = (menuId: string) => `panel-${menuId}`;
