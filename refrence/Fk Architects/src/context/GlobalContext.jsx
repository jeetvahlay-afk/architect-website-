import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { smoothScrollTo } from "../lib/smoothScroll";

const GlobalContext = createContext(null);

const emptyContact = {
  name: "",
  company: "",
  email: "",
  phone: "",
  system: "",
  application: "",
  area: "",
  message: "",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function GlobalProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [contactForm, setContactForm] = useState(emptyContact);
  const [contactStatus, setContactStatus] = useState("idle"); // idle | sending | success | error
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle"); // idle | success | error

  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const scrollToSection = useCallback((id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) smoothScrollTo(el, { duration: 1.05 });
  }, []);

  const setEnquirySystem = useCallback((systemName) => {
    setContactForm((f) => ({ ...f, system: systemName }));
    setContactStatus("idle");
  }, []);

  const inquireAboutSystem = useCallback((systemName) => {
    setContactForm((f) => ({ ...f, system: systemName }));
    setContactStatus("idle");
    setMenuOpen(false);
    const el = document.getElementById("contact");
    if (el) smoothScrollTo(el, { duration: 1.05 });
  }, []);

  const toggleService = useCallback(
    (i) => setOpenService((cur) => (cur === i ? -1 : i)),
    [],
  );

  const updateContactField = useCallback((field, value) => {
    setContactForm((f) => ({ ...f, [field]: value }));
    setContactStatus("idle");
  }, []);

  const submitContact = useCallback(() => {
    const f = contactForm;
    if (!f.name.trim() || !EMAIL_RE.test(f.email.trim()) || !f.message.trim()) {
      setContactStatus("error");
      return;
    }
    setContactStatus("sending");
    setTimeout(() => {
      setContactStatus("success");
      setContactForm(emptyContact);
    }, 650);
  }, [contactForm]);

  const submitNewsletter = useCallback(() => {
    if (!EMAIL_RE.test(newsletterEmail.trim())) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("success");
    setNewsletterEmail("");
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
      toggleService,
      contactForm,
      contactStatus,
      updateContactField,
      submitContact,
      setEnquirySystem,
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
      toggleService,
      contactForm,
      contactStatus,
      updateContactField,
      submitContact,
      setEnquirySystem,
      inquireAboutSystem,
      newsletterEmail,
      newsletterStatus,
      submitNewsletter,
    ],
  );

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error("useGlobal must be used inside GlobalProvider");
  return ctx;
}
