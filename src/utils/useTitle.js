import { useEffect } from 'react';

// Sets the browser tab title for a page: "Page | CodeTemar". With no page name, the site's default title.
export default function useTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} | CodeTemar` : 'CodeTemar | Learn to code by writing code';
  }, [page]);
}
