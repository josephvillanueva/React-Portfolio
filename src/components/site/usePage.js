import { useEffect } from "react";

const SITE = "Joseph Villanueva";

// Sets the tab title and description for a page.
export function usePage(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Product, Systems Analysis and UI/UX`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
