//#region src/admin.d.ts
declare function OperatorPage(): import("react").JSX.Element;
declare const pages: {
  "/operator": typeof OperatorPage;
};
//#endregion
export { pages };