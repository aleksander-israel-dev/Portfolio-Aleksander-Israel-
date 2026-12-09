// Menu items. The number is also the keyboard shortcut (press 3 → Projects).
// "id" must match the id of a <section> on the home page.
export const nav = [
  { id: "home", label: "Home", key: "1" },
  { id: "about", label: "About", key: "2" },
  { id: "projects", label: "Projects", key: "3" },
  { id: "stack", label: "Stack", key: "4" },
  { id: "experience", label: "Experience", key: "5" },
  { id: "contact", label: "Contact", key: "6" },
] as const;
