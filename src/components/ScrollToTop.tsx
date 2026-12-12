import type { MouseEvent } from 'react';

import { useScrolledPast } from '../hooks/useScrolledPast';
import { scrollToTop } from '../utils/scrollToTop';

// Fixed circle shown once the page is scrolled past 100px.
export function ScrollToTop() {
  const visible = useScrolledPast(100);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTop();
  };

  return (
    <a
      className={visible ? 'button__return-top is-visible' : 'button__return-top'}
      id="scroll-to-top"
      href="#section-top"
      onClick={handleClick}
    >
      <img src="/app/img/icon-arrow-up.svg" alt="Return to top" />
    </a>
  );
}
