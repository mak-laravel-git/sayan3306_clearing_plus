/** Slide-and-fade for shell menus. Scoped so other dropdowns keep their own timing. */
export const menuPanelMotion =
  "w-72! min-w-60 duration-200 ease-out motion-reduce:animate-none motion-reduce:transition-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95";
