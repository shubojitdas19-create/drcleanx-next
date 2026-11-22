"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { SearchModal } from "@/components/search-modal";
import "@/app/storefront-refinements.css";

const offerMessages = [
  { text: "Get 10% off on your first order", code: "FIRST10" },
  { text: "Free delivery on orders above ₹499" },
  { text: "Everyday home-care essentials from Tarakeswar, Hooghly" },
  { text: "Clean today. Fresh tomorrow." },
];

const links = [
  { label: "Shop all", href: "/shop" },
  { label: "Our story", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
];

export function StorefrontHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();

  // Listen for Ctrl+K / Cmd+K to open search anywhere
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Current offers">
        <div className="announcement-track">
          {[false, true].map((isRepeat) => (
            <div aria-hidden={isRepeat || undefined} className="announcement-group" key={isRepeat ? "repeat" : "original"}>
              {offerMessages.map((message) => (
                <span className="announcement-item" key={message.text}>
                  {message.text}
                  {message.code ? <span className="announcement-code">{message.code}</span> : null}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <header className="store-header">
        <button
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="store-navigation"
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link aria-label="Dr Cleanx home" className="brand-mark" href="/">
          <Image
            alt="Dr Cleanx"
            className="brand-logo"
            height={52}
            priority
            src="/drcleanx-logo.png"
            width={160}
          />
        </Link>
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? " is-open" : ""}`} id="store-navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a
            className="mobile-nav-contact"
            href="https://wa.me/917865913249"
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp Support <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
        <div className="header-actions">
          <button
            aria-label="Search products (Ctrl+K)"
            className="icon-button"
            onClick={() => setSearchOpen(true)}
            type="button"
          >
            <Search size={19} />
          </button>
          <a aria-label="Your wishlist" className="icon-button wishlist-button" href="/cart">
            <Heart size={19} />
          </a>
          <div className="profile-menu">
            <button
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              aria-label="Account menu"
              className="icon-button"
              onClick={() => setProfileOpen((open) => !open)}
              type="button"
            >
              <User size={19} />
            </button>
            {profileOpen ? (
              <div className="profile-menu-panel" role="menu">
                <Link href="/faq" role="menuitem" onClick={() => setProfileOpen(false)}>
                  Customer Care
                </Link>
                <hr className="profile-menu-divider" />
                <Link href="/shop" role="menuitem" onClick={() => setProfileOpen(false)}>
                  Shop all products
                </Link>
                <Link href="/contact" role="menuitem" onClick={() => setProfileOpen(false)}>
                  Contact support
                </Link>
                <Link href="/faq" role="menuitem" onClick={() => setProfileOpen(false)}>
                  Help &amp; FAQs
                </Link>
              </div>
            ) : null}
          </div>
          <Link
            aria-label={`Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="bag-button"
            href="/cart"
          >
            <ShoppingBag size={18} />
            <span className="bag-label">Bag</span>
            <span aria-atomic="true" aria-live="polite" className="bag-count">
              {itemCount}
            </span>
          </Link>
        </div>
      </header>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
