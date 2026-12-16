
(function () {
  "use strict";

  const config = window.HEXUS_CONFIG || {};
  const host = document.getElementById("link-groups");

  // Consistent minimalist SVG icon paths.
  // All icons inherit the Hexus theme through currentColor.

  const icons = {
    document: [
      "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
      "M14 2v6h6",
      "M8 13h8",
      "M8 17h8"
    ],

    email: [
      "M3 5h18v14H3z",
      "m3 6 9 7 9-7"
    ],

    whatsapp: [
      // Minimalist conversation bubble
      "M20.2 11.4a8.2 8.2 0 0 1-11.9 7.3L4 20l1.4-4.1a8.2 8.2 0 1 1 14.8-4.5Z",

      // Telephone handset
      "M9.1 8.4c.2-.5.5-.6.8-.6h.6c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.8c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.6c.2-.2.4-.2.7-.1l1.9.8c.3.1.4.3.4.5v.6c0 .3-.1.6-.6.8-.5.2-1.3.3-2.2 0-1-.3-2.2-.9-3.3-2-1.1-1.1-1.7-2.3-2-3.3-.2-.9-.1-1.7.1-2.2Z"
    ],

    instagram: [
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z",
      "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
      "M17.5 6.5h.01"
    ],

    website: [
      "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
      "M2 12h20",
      "M12 2a15 15 0 0 1 0 20",
      "M12 2a15 15 0 0 0 0 20"
    ]
  };

  // Create consistent SVG icons.

  function createIcon(type) {
    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );

    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "23");
    svg.setAttribute("height", "23");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const paths = icons[type] || icons.website;

    paths.forEach(pathData => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
      );

      path.setAttribute("d", pathData);
      svg.appendChild(path);
    });

    return svg;
  }

  // Validate destinations, including locally hosted PDF files.

  function usable(url) {
    return typeof url === "string" &&
      url.trim() !== "" &&
      !url.includes("REPLACE-WITH") &&
      /^(https:\/\/|mailto:|tel:|\.\/)/i.test(url);
  }

  // Render the link groups.

  function render() {
    if (!host) return;

    host.innerHTML = "";

    let visibleCount = 0;

    (config.groups || []).forEach(group => {
      const links = (group.links || []).filter(link =>
        link.status === "coming-soon" || usable(link.url)
      );

      if (!links.length) return;

      const heading = document.createElement("div");
      heading.className = "group-label";
      heading.textContent = (group.title || "LINKS").toUpperCase();

      host.appendChild(heading);

      links.forEach(link => {
        visibleCount++;

        const comingSoon = link.status === "coming-soon";

        const card = document.createElement(
          comingSoon ? "div" : "a"
        );

        card.className = "link-card";

        if (comingSoon) {
          card.classList.add("coming-soon");
          card.setAttribute("aria-disabled", "true");
        } else {
          card.href = link.url;

          if (/^https:\/\//i.test(link.url)) {
            card.target = "_blank";
            card.rel = "noopener noreferrer";
          }
        }

        // Icon

        const icon = document.createElement("span");
        icon.className = "link-icon";
        icon.appendChild(createIcon(link.icon));

        // Text content

        const copy = document.createElement("span");
        copy.className = "link-copy";

        const title = document.createElement("span");
        title.className = "link-title";
        title.textContent = link.title || "Open link";

        const desc = document.createElement("span");
        desc.className = "link-description";
        desc.textContent = link.description || "";

        copy.append(title, desc);

        card.append(icon, copy);

        // Status or navigation indicator

        if (comingSoon) {
          const badge = document.createElement("span");
          badge.className = "link-status";
          badge.textContent = "Coming Soon";

          card.appendChild(badge);
        } else {
          const arrow = document.createElement("span");
          arrow.className = "arrow";
          arrow.textContent = "↗";

          card.appendChild(arrow);
        }

        host.appendChild(card);
      });
    });

    // Empty state

    if (!visibleCount) {
      const note = document.createElement("p");
      note.className = "empty-note";
      note.textContent =
        "Company links are being prepared. Please check back soon.";

      host.appendChild(note);
    }

    // Primary contact

    const contact = document.getElementById("primary-contact");

    if (contact && usable(config.primaryContact)) {
      contact.href = config.primaryContact;
    } else if (contact) {
      contact.style.display = "none";
    }

    // Current year

    const year = document.getElementById("year");

    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  render();

})();
