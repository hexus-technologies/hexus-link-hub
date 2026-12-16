
(function () {
  const config = window.HEXUS_CONFIG || {};
  const host = document.getElementById("link-groups");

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
  "M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.25-1.64a11.9 11.9 0 0 0 5.82 1.52h.01c6.58 0 11.94-5.36 11.94-11.94a11.87 11.87 0 0 0-3.5-8.46ZM12.08 21.86h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.87 9.87 0 0 1-1.52-5.31c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Z",
  "M17.83 14.91c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.09 1.3 3.3c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z"
]

,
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

  function createIcon(type) {
    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg", "svg"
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

    (icons[type] || icons.website).forEach(pathData => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg", "path"
      );
      path.setAttribute("d", pathData);
      svg.appendChild(path);
    });

   if (type === "whatsapp") {
  svg.setAttribute("fill", "#25D366");
  svg.setAttribute("stroke", "#25D366");
} return svg;
  }

  function usable(url) {
    return typeof url === "string" &&
      url.trim() !== "" &&
      !url.includes("REPLACE-WITH") &&
      /^(https:\/\/|mailto:|tel:|\.\/)/i.test(url);
  }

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

        const icon = document.createElement("span");
        icon.className = "link-icon";
        icon.appendChild(createIcon(link.icon));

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

    if (!visibleCount) {
      const note = document.createElement("p");
      note.className = "empty-note";
      note.textContent =
        "Company links are being prepared. Please check back soon.";
      host.appendChild(note);
    }

    const contact = document.getElementById("primary-contact");

    if (contact && usable(config.primaryContact)) {
      contact.href = config.primaryContact;
    } else if (contact) {
      contact.style.display = "none";
    }

    const year = document.getElementById("year");
    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  render();
})();
