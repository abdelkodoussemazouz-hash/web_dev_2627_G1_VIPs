"use strict";

/**
 * Small DOM helpers shared by the admin page scripts.
 * Load after data.js and before the page script.
 */

/** Create an element, optionally with a class and some text. */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

/** Case-insensitive search: does `text` contain `query`? */
function matchesSearch(text, query) {
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

/** Build the link to the admin-only details page. */
function detailsUrl(type, id) {
  return `details.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;
}
