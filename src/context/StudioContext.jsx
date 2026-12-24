import { useCallback, useMemo, useState } from 'react';
import { StudioContext } from './studioContextStore.js';
import { smoothScrollTo } from '../lib/smoothScroll.js';
import {
  EMPTY_CONTACT_FORM,
  isValidEmail,
  validateContactForm,
} from '../lib/validation.js';

export function StudioProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeProject, setActiveProject] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [contactForm, setContactForm] = useState(EMPTY_CONTACT_FORM);
  const [contactStatus, setContactStatus] = useState('idle');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const scrollToSection = useCallback((id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) smoothScrollTo(el, { duration: 1.05 });
  }, []);

  const inquireAboutSystem = useCallback((systemName) => {
    setContactForm((prev) => ({ ...prev, system: systemName }));
    setContactStatus('idle');
    setMenuOpen(false);
    const el = document.getElementById('contact');
    if (el) smoothScrollTo(el, { duration: 1.05 });
  }, []);

  const toggleService = useCallback(
    (index) => setOpenService((cur) => (cur === index ? -1 : index)),
    []
  );

  const updateContactField = useCallback((field, value) => {
    setContactForm((prev) => ({ ...prev, [field]: value }));
    setContactStatus('idle');
  }, []);

  const submitContact = useCallback(() => {
    if (!validateContactForm(contactForm)) {
      setContactStatus('error');
      return;
    }
    setContactStatus('sending');
    window.setTimeout(() => {
      setContactStatus('success');
      setContactForm(EMPTY_CONTACT_FORM);
    }, 650);
  }, [contactForm]);

  const submitNewsletter = useCallback(() => {
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  }, [newsletterEmail]);

  const value = useMemo(
    () => ({
      menuOpen,
      toggleMenu,
      closeMenu,
      activeSection,
      setActiveSection,
      scrollToSection,
      activeProject,
      setActiveProject,
      openService,
      setOpenService,
      toggleService,
      contactForm,
      contactStatus,
      updateContactField,
      submitContact,
      inquireAboutSystem,
      newsletterEmail,
      setNewsletterEmail,
      newsletterStatus,
      setNewsletterStatus,
      submitNewsletter,
    }),
    [
      menuOpen,
      toggleMenu,
      closeMenu,
      activeSection,
      scrollToSection,
      activeProject,
      openService,
      setOpenService,
      toggleService,
      contactForm,
      contactStatus,
      updateContactField,
      submitContact,
      inquireAboutSystem,
      newsletterEmail,
      newsletterStatus,
      submitNewsletter,
    ]
  );

  return (
    <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
  );
}
