import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Header, Nav, Footer } from './Global';
import { ScrollToTop } from './ScrollToTop';
import { useNavToggle } from '../utils/useNavToggle';

interface LayoutProps {
  pagename: string;
  centered?: boolean;
  children: ReactNode;
}

export function Layout({ pagename, centered = false, children }: LayoutProps) {
  const { isNavOpen, toggleNav } = useNavToggle();

  // A literal <title> JSX element does not set document.title in a client
  // render, so the title is set as a side effect.
  useEffect(() => {
    document.title = pagename;
  }, [pagename]);

  return (
    <div id="page-top" className="main-container">
      <Header isNavOpen={isNavOpen} onToggle={toggleNav} />
      <Nav isNavOpen={isNavOpen} />
      <div className="main-content">
        <div className={centered ? 'main__content--centered content--center' : 'main__content--centered'}>
          {children}
        </div>
      </div>
      <ScrollToTop />
      <Footer />
    </div>
  );
}