import { useState, useCallback } from 'react';

/**
 * Open and closed state of the mobile nav. Layout owns it and passes it to
 * Header (the toggle input) and Nav (the `nav__visible` class).
 */
export function useNavToggle() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = useCallback(() => {
    setIsNavOpen((prev) => !prev);
  }, []);

  return { isNavOpen, toggleNav };
}
