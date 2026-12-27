import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './SectionMenu.css';

// Headings that appear in the menu. Add more class names here if needed.
const HEADINGS = '.learning-page h2, .learning-page .solution-subheading, .learning-page .pptdoc-subheading';

export default function SectionMenu({ topics, current, onSelect }) {
  const [open, setOpen] = useState(false);
  const [sections, setSections] = useState([]);
  const [active, setActive] = useState(0);

  // Read the headings of the page. Re-read when the page content changes.
  useEffect(() => {
    const page = document.querySelector('.learning-page');
    if (!page) return;
    const scan = () => setSections([...document.querySelectorAll(HEADINGS)]);
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(page, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [current]);

  // Highlight the section that is on screen
  useEffect(() => {
    const onScroll = () => {
      let index = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top < 140) index = i;
      });
      setActive(index);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goToSection = (el) => {
    setOpen(false);
    const top = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const goToTopic = (number) => {
    setOpen(false);
    onSelect(number);
    window.scrollTo(0, 0);
  };

  return createPortal(
    <div className={`section-menu ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="section-menu-burger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <span /><span /><span />
      </button>

      <div className="section-menu-overlay" onClick={() => setOpen(false)} />

      <aside className="section-menu-panel" inert={!open}>
        <h4>On this page</h4>
        {sections.map((el, i) => (
          <button
            type="button"
            key={i}
            className={i === active ? 'is-active' : ''}
            onClick={() => goToSection(el)}
          >
            {el.textContent}
          </button>
        ))}

        <h4>All topics</h4>
        {topics.map((topic) => (
          <button
            type="button"
            key={topic.number}
            className={topic.number === current ? 'is-active' : ''}
            onClick={() => goToTopic(topic.number)}
          >
            <small>{topic.number}</small> {topic.title}
          </button>
        ))}
      </aside>
    </div>,
    document.body
  );
}
