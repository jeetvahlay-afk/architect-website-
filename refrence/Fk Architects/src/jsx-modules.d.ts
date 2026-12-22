// Page components are plain JSX (matching the imported project); type them loosely.
declare module "*.jsx" {
  const Component: (props: Record<string, unknown>) => JSX.Element;
  export default Component;
}
